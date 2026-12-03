import { NextRequest, NextResponse } from 'next/server';
import { getOtpSession } from '../../../../../lib/whatsapp-otp';

/**
 * GET /api/auth/whatsapp/status?sessionId=...
 * Polled by the login screen while waiting for the resident's WhatsApp message to trigger OTP delivery.
 */
export async function GET(request: NextRequest) {
  const sessionId = request.nextUrl.searchParams.get('sessionId')?.trim() || '';
  if (!sessionId) {
    return NextResponse.json(
      { success: false, error: 'Missing sessionId parameter.' },
      { status: 400 }
    );
  }

  const session = getOtpSession(sessionId);
  if (!session) {
    return NextResponse.json(
      { success: false, status: 'EXPIRED', error: 'Verification session expired or not found.' },
      { status: 404 }
    );
  }

  const expiresInSeconds = Math.max(0, Math.floor((session.expiresAt - Date.now()) / 1000));

  return NextResponse.json(
    {
      success: true,
      sessionId: session.sessionId,
      status: session.status,
      expiresInSeconds,
      error: session.lastError ?? null,
    },
    {
      headers: {
        'Cache-Control': 'no-store',
      },
    }
  );
}
