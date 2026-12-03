import { NextRequest, NextResponse } from 'next/server';
import {
  buildWhatsAppVerifyUrl,
  createOtpSession,
  getWhatsAppConfig,
} from '../../../../lib/whatsapp-otp';

export async function POST(request: NextRequest) {
  try {
    const configResult = getWhatsAppConfig();
    if (!configResult.configured) {
      return NextResponse.json(
        {
          success: false,
          error: `WhatsApp OTP is not configured yet. Missing environment variables: ${configResult.missing.join(', ')}`,
          missingEnv: configResult.missing,
        },
        { status: 503 }
      );
    }

    const body = await request.json().catch(() => null);
    const phone = typeof body?.phone === 'string' ? body.phone.trim() : '';
    if (!phone) {
      return NextResponse.json(
        { success: false, error: 'Phone number is required.' },
        { status: 400 }
      );
    }

    const result = createOtpSession(phone);
    if (!result.ok) {
      return NextResponse.json(
        {
          success: false,
          error: result.error,
          retryAfterSeconds: result.retryAfterSeconds,
        },
        { status: result.status }
      );
    }

    const { session } = result;
    const whatsappUrl = buildWhatsAppVerifyUrl(
      configResult.config.businessPhone,
      session.challengeCode
    );

    return NextResponse.json({
      success: true,
      message: 'Send the pre-filled WhatsApp message to receive your free 6-digit OTP.',
      sessionId: session.sessionId,
      phone: session.displayPhone,
      challengeCode: session.challengeCode,
      prefilledMessage: `Verify Saltmere Login: ${session.challengeCode}`,
      whatsappUrl,
      businessPhone: `+${configResult.config.businessPhone}`,
      expiresInSeconds: Math.max(0, Math.floor((session.expiresAt - Date.now()) / 1000)),
    });
  } catch (err) {
    console.error('[WhatsApp OTP] /api/auth/send-otp error:', err);
    return NextResponse.json(
      { success: false, error: 'Failed to initialize WhatsApp verification session.' },
      { status: 500 }
    );
  }
}
