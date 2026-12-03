import { NextRequest, NextResponse } from 'next/server';
import {
  createOtpSession,
  getWhatsAppConfig,
  isValidE164Digits,
  issueOtpForSession,
  lookupRegisteredResident,
  normalizePhone,
  sendWhatsAppOtpMessage,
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
    const normalizedPhone = normalizePhone(phone);
    if (!phone || !isValidE164Digits(normalizedPhone)) {
      return NextResponse.json(
        { success: false, error: 'Please enter a valid mobile number with country code.' },
        { status: 400 }
      );
    }

    // Strictly verify that this phone number belongs to a registered resident in the backend
    const residentLookup = await lookupRegisteredResident(normalizedPhone, phone);
    if (residentLookup.status !== 'FOUND') {
      const httpStatus = residentLookup.status === 'BACKEND_UNAVAILABLE' ? 503 : 403;
      return NextResponse.json(
        {
          success: false,
          error: residentLookup.error,
          code: residentLookup.status,
        },
        { status: httpStatus }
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
    const otp = issueOtpForSession(session);

    const sendResult = await sendWhatsAppOtpMessage(
      session.phone,
      otp,
      configResult.config
    );

    if (!sendResult.ok) {
      console.error('[WhatsApp OTP] Meta API send failed:', sendResult.error);
      return NextResponse.json(
        {
          success: false,
          error: `Could not send WhatsApp OTP: ${sendResult.error}`,
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'A 6-digit verification code has been sent to your WhatsApp.',
      sessionId: session.sessionId,
      phone: session.displayPhone,
      deliveryMode: sendResult.mode,
      expiresInSeconds: Math.max(0, Math.floor((session.expiresAt - Date.now()) / 1000)),
    });
  } catch (err) {
    console.error('[WhatsApp OTP] /api/auth/send-otp error:', err);
    return NextResponse.json(
      { success: false, error: 'Failed to send WhatsApp OTP. Please try again.' },
      { status: 500 }
    );
  }
}
