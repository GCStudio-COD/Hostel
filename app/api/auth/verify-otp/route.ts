import { NextRequest, NextResponse } from 'next/server';
import {
  resolveResidentProfile,
  signResidentToken,
  verifySessionOtp,
} from '../../../../lib/whatsapp-otp';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => null);
    const sessionId = typeof body?.sessionId === 'string' ? body.sessionId.trim() : '';
    const phone = typeof body?.phone === 'string' ? body.phone.trim() : '';
    const otp = typeof body?.otp === 'string' ? body.otp.trim() : '';

    if (!sessionId || !phone || !otp) {
      return NextResponse.json(
        { success: false, error: 'Session ID, phone number, and 6-digit OTP are required.' },
        { status: 400 }
      );
    }

    const verification = verifySessionOtp(sessionId, phone, otp);
    if (!verification.ok) {
      return NextResponse.json(
        { success: false, error: verification.error },
        { status: verification.status }
      );
    }

    const { session } = verification;
    const resident = await resolveResidentProfile(session.phone, session.displayPhone);
    const token = signResidentToken(resident);

    const response = NextResponse.json({
      success: true,
      token,
      resident,
    });

    response.cookies.set('saltmere_session', token, {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      path: '/',
      maxAge: 7 * 24 * 60 * 60, // 7 days
    });

    return response;
  } catch (err) {
    console.error('[WhatsApp OTP] /api/auth/verify-otp error:', err);
    return NextResponse.json(
      { success: false, error: 'Failed to verify OTP. Please try again.' },
      { status: 500 }
    );
  }
}
