'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import {
  ShieldCheck,
  ArrowRight,
  Check,
  AlertCircle,
  Loader2,
  MessageSquare,
  RefreshCw,
} from 'lucide-react';
import { api } from '../../lib/api';

type LoginStep = 'PHONE' | 'OTP' | 'SUCCESS';

export default function LoginPage() {
  const router = useRouter();

  // Multi-step state: 'PHONE' | 'OTP' | 'SUCCESS'
  const [step, setStep] = useState<LoginStep>('PHONE');

  // Phone input state
  const [countryCode, setCountryCode] = useState('+91');
  const [phoneNumber, setPhoneNumber] = useState('');

  // Signed OTP session token returned by /api/auth/send-otp
  const [sessionId, setSessionId] = useState<string | null>(null);

  // OTP state (6 digits)
  const [otpDigits, setOtpDigits] = useState<string[]>(['', '', '', '', '', '']);
  const otpInputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // UI status
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [countdown, setCountdown] = useState(30);
  const [residentProfile, setResidentProfile] = useState<{
    name: string;
    roomNumber: string;
  } | null>(null);

  // Countdown timer for resend
  useEffect(() => {
    let timer: ReturnType<typeof setInterval> | undefined;
    if (step === 'OTP' && countdown > 0) {
      timer = setInterval(() => setCountdown((c) => Math.max(0, c - 1)), 1000);
    }
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [step, countdown]);

  const getFullPhone = () => `${countryCode} ${phoneNumber.replace(/[^0-9]/g, '')}`;

  // Step 1: Send 6-digit OTP directly to the resident's WhatsApp
  const handleSendOtp = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setErrorMessage(null);

    const cleanNum = phoneNumber.replace(/[^0-9]/g, '');
    if (cleanNum.length < 7 || cleanNum.length > 14) {
      setErrorMessage('Please enter a valid mobile number.');
      return;
    }

    setIsSubmitting(true);
    const fullPhone = `${countryCode} ${cleanNum}`;

    try {
      const res = await api.sendOtp(fullPhone);
      setSessionId(res.sessionId);
      setOtpDigits(['', '', '', '', '', '']);
      setCountdown(30);
      setStep('OTP');
      setTimeout(() => {
        otpInputRefs.current[0]?.focus();
      }, 150);
    } catch (err: unknown) {
      const message =
        err instanceof Error
          ? err.message
          : 'Unable to send WhatsApp OTP. Please try again.';
      setErrorMessage(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle individual OTP input keying
  const handleOtpChange = (index: number, value: string) => {
    const char = value.replace(/[^0-9]/g, '').slice(-1);

    const newDigits = [...otpDigits];
    newDigits[index] = char;
    setOtpDigits(newDigits);
    setErrorMessage(null);

    if (char && index < 5) {
      otpInputRefs.current[index + 1]?.focus();
    }
  };

  // Handle Backspace navigation across OTP boxes
  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otpDigits[index] && index > 0) {
      otpInputRefs.current[index - 1]?.focus();
    }
  };

  // Handle pasting full 6-digit OTP
  const handleOtpPaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData('text').replace(/[^0-9]/g, '').slice(0, 6);
    if (!pasted) return;

    const newDigits = [...otpDigits];
    for (let i = 0; i < pasted.length; i++) {
      newDigits[i] = pasted[i];
    }
    setOtpDigits(newDigits);
    setErrorMessage(null);

    const nextIndex = Math.min(pasted.length, 5);
    otpInputRefs.current[nextIndex]?.focus();
  };

  // Step 2: Verify 6-digit OTP against server
  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    const enteredCode = otpDigits.join('');

    if (!sessionId) {
      setErrorMessage('Verification session expired. Please request a new WhatsApp OTP.');
      setStep('PHONE');
      return;
    }

    if (enteredCode.length !== 6) {
      setErrorMessage('Please enter the complete 6-digit verification code from WhatsApp.');
      return;
    }

    setIsSubmitting(true);
    setErrorMessage(null);
    const fullPhone = getFullPhone();

    try {
      const res = await api.verifyOtp(sessionId, fullPhone, enteredCode);
      const profile = {
        name: res.resident?.name || 'NookLiving Resident',
        roomNumber: res.resident?.roomNumber || 'Resident',
      };
      setResidentProfile(profile);
      if (typeof window !== 'undefined') {
        localStorage.setItem('saltmere_auth_token', res.token);
        localStorage.setItem(
          'saltmere_resident',
          JSON.stringify({ ...res.resident, phone: fullPhone })
        );
      }
      setStep('SUCCESS');
      setTimeout(() => {
        router.push('/student');
      }, 1500);
    } catch (err: unknown) {
      const message =
        err instanceof Error
          ? err.message
          : 'Invalid or expired verification code. Please check WhatsApp and try again.';
      setErrorMessage(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF5F7] font-sans text-[#1E141A] flex flex-col justify-between selection:bg-[#ba396a] selection:text-white relative overflow-hidden">
      {/* Subtle Brand Ambient Glow */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-32 -left-24 w-96 h-96 rounded-full bg-[#ba396a]/10 blur-3xl" />
        <div className="absolute -bottom-32 -right-24 w-96 h-96 rounded-full bg-[#816AB0]/12 blur-3xl" />
      </div>

      {/* ========================================================================= */}
      {/* 1. TOP BRAND HEADER                                                       */}
      {/* ========================================================================= */}
      <header className="w-full bg-white/90 backdrop-blur-md border-b border-[#EEDDE3] py-3 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center select-none">
            <Image
              src="/logo.png"
              alt="NookLiving"
              width={160}
              height={50}
              className="h-9 sm:h-11 w-auto object-contain"
              priority
            />
          </div>

          <div className="flex items-center gap-3">
            <span className="inline-flex items-center text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-[#ba396a] bg-[#ba396a]/8 border border-[#ba396a]/20 px-3 py-1 rounded-full select-none">
              Resident Access Portal
            </span>
          </div>
        </div>
      </header>

      {/* ========================================================================= */}
      {/* 2. AUTHENTICATION CARD WORKSPACE                                          */}
      {/* ========================================================================= */}
      <main className="flex-1 flex items-center justify-center py-10 sm:py-14 px-4 sm:px-6">
        <div className="w-full max-w-md bg-white rounded-[28px] sm:rounded-[32px] p-6 sm:p-9 shadow-[0_14px_40px_rgba(186,57,106,0.09)] border border-[#EEDDE3] relative overflow-hidden">
          {/* Top Brand Accent Stripe (#ba396a -> #816AB0) */}
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#ba396a] to-[#816AB0]" />

          {/* ================= STEP 1: ENTER MOBILE NUMBER ================= */}
          {step === 'PHONE' && (
            <div className="space-y-6">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#816AB0]/12 border border-[#816AB0]/25 text-[#816AB0] text-[10px] font-semibold tracking-wider uppercase">
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>WhatsApp OTP Login</span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1E141A] tracking-tight">
                  Resident Portal Login
                </h1>
                <p className="text-xs sm:text-sm text-[#6E5A63] leading-relaxed">
                  Enter your registered NookLiving WhatsApp number and we&apos;ll send a 6-digit
                  One-Time Password directly to your WhatsApp.
                </p>
              </div>

              <form onSubmit={handleSendOtp} className="space-y-4">
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#6E5A63] mb-1.5">
                    WhatsApp Mobile Number
                  </label>
                  <div className="flex items-center rounded-2xl bg-[#FAF5F7] border border-[#EEDDE3] focus-within:bg-white focus-within:border-[#ba396a] focus-within:ring-2 focus-within:ring-[#ba396a]/15 transition-all overflow-hidden">
                    <select
                      value={countryCode}
                      onChange={(e) => setCountryCode(e.target.value)}
                      className="bg-transparent pl-3 pr-2 py-3 text-xs font-semibold text-[#1E141A] border-r border-[#EEDDE3] focus:outline-none cursor-pointer"
                    >
                      <option value="+91">🇮🇳 +91 (IN)</option>
                      <option value="+1">🇺🇸 +1 (US)</option>
                      <option value="+44">🇬🇧 +44 (UK)</option>
                      <option value="+971">🇦🇪 +971 (UAE)</option>
                      <option value="+65">🇸🇬 +65 (SG)</option>
                    </select>

                    <input
                      type="tel"
                      required
                      value={phoneNumber}
                      onChange={(e) => {
                        setPhoneNumber(e.target.value);
                        setErrorMessage(null);
                      }}
                      placeholder="98765 43210"
                      maxLength={14}
                      className="w-full px-3.5 py-3 text-sm text-[#1E141A] placeholder:text-[#9D8792] focus:outline-none font-mono bg-transparent"
                    />
                  </div>
                </div>

                {errorMessage && (
                  <div className="flex items-start gap-2 p-3 rounded-xl bg-[#FDF2F5] border border-[#ba396a]/30 text-[#9f2554] text-xs font-medium">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-[#ba396a]" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#ba396a] to-[#816AB0] hover:opacity-95 disabled:opacity-60 text-white font-semibold text-xs sm:text-sm tracking-wide transition-all shadow-[0_6px_18px_rgba(186,57,106,0.28)] active:scale-98 cursor-pointer flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Sending OTP via WhatsApp...</span>
                    </>
                  ) : (
                    <>
                      <MessageSquare className="w-4 h-4" />
                      <span>Send WhatsApp OTP</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>

              <div className="pt-3 border-t border-[#F4E8EC] text-center">
                <p className="text-[11px] text-[#6E5A63] leading-relaxed">
                  Your 6-digit verification code will arrive directly in WhatsApp within seconds.
                </p>
              </div>
            </div>
          )}

          {/* ================= STEP 2: ENTER 6-DIGIT OTP ================= */}
          {step === 'OTP' && (
            <div className="space-y-6">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#ba396a]/10 border border-[#ba396a]/25 text-[#ba396a] text-[10px] font-semibold tracking-wider uppercase">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>OTP Sent via WhatsApp</span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1E141A] tracking-tight">
                  Enter 6-Digit Code
                </h1>
                <p className="text-xs sm:text-sm text-[#6E5A63] leading-relaxed">
                  We sent a 6-digit verification code on WhatsApp to{' '}
                  <strong className="text-[#1E141A] font-mono">{getFullPhone()}</strong>.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setStep('PHONE');
                    setErrorMessage(null);
                  }}
                  className="text-xs text-[#816AB0] font-semibold underline underline-offset-2 hover:text-[#ba396a] transition-colors cursor-pointer inline-block"
                >
                  Edit phone number
                </button>
              </div>

              <form onSubmit={handleVerifyOtp} className="space-y-5">
                <div>
                  <div className="flex items-center justify-between gap-1.5 sm:gap-2">
                    {otpDigits.map((digit, idx) => (
                      <input
                        key={idx}
                        ref={(el) => {
                          otpInputRefs.current[idx] = el;
                        }}
                        type="text"
                        inputMode="numeric"
                        autoComplete={idx === 0 ? 'one-time-code' : 'off'}
                        maxLength={1}
                        value={digit}
                        onChange={(e) => handleOtpChange(idx, e.target.value)}
                        onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                        onPaste={handleOtpPaste}
                        className="w-11 sm:w-13 h-13 sm:h-14 text-center font-mono text-xl sm:text-2xl font-bold bg-[#FAF5F7] border border-[#EEDDE3] rounded-2xl focus:bg-white focus:border-[#ba396a] focus:ring-2 focus:ring-[#ba396a]/20 focus:outline-none transition-all text-[#1E141A]"
                      />
                    ))}
                  </div>
                </div>

                {errorMessage && (
                  <div className="flex items-start gap-2 p-3 rounded-xl bg-[#FDF2F5] border border-[#ba396a]/30 text-[#9f2554] text-xs font-medium">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-[#ba396a]" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#ba396a] to-[#816AB0] hover:opacity-95 disabled:opacity-60 text-white font-semibold text-xs sm:text-sm tracking-wide transition-all shadow-[0_6px_18px_rgba(186,57,106,0.28)] active:scale-98 cursor-pointer flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Verifying Security Code...</span>
                    </>
                  ) : (
                    <>
                      <span>Verify &amp; Enter Resident Portal</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>

              <div className="text-center pt-3 border-t border-[#F4E8EC]">
                {countdown > 0 ? (
                  <p className="text-xs text-[#6E5A63]">
                    Resend WhatsApp OTP in{' '}
                    <span className="font-mono font-semibold text-[#ba396a]">{countdown}s</span>
                  </p>
                ) : (
                  <button
                    type="button"
                    disabled={isSubmitting}
                    onClick={() => handleSendOtp()}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#816AB0] hover:text-[#ba396a] hover:underline cursor-pointer disabled:opacity-50 transition-colors"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Resend OTP on WhatsApp</span>
                  </button>
                )}
              </div>
            </div>
          )}

          {/* ================= STEP 3: SUCCESS STATE ================= */}
          {step === 'SUCCESS' && (
            <div className="py-8 text-center space-y-4 animate-fadeIn">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#ba396a] to-[#816AB0] text-white flex items-center justify-center mx-auto shadow-md">
                <Check className="w-8 h-8" />
              </div>

              <div className="space-y-1">
                <span className="text-[10px] uppercase tracking-widest font-semibold text-[#816AB0]">
                  WhatsApp Verification Complete
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1E141A]">
                  Welcome Back, {residentProfile?.name || 'Resident'}
                </h2>
                <p className="text-xs sm:text-sm text-[#6E5A63] max-w-xs mx-auto">
                  Assigned Room:{' '}
                  <strong className="text-[#ba396a] font-semibold">
                    {residentProfile?.roomNumber || 'Resident'}
                  </strong>
                </p>
              </div>

              <div className="flex items-center justify-center gap-2 pt-2 text-xs text-[#6E5A63]">
                <Loader2 className="w-4 h-4 animate-spin text-[#ba396a]" />
                <span>Redirecting to your NookLiving Resident Portal...</span>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* ========================================================================= */}
      {/* 3. FOOTER LEGAL & DESK NOTE                                               */}
      {/* ========================================================================= */}
      <footer className="w-full py-4 text-center text-xs text-[#6E5A63] border-t border-[#EEDDE3] bg-white/60">
        <p>
          &copy; 2026 NookLiving Hostel &amp; Co-Living Residence. Verified via Official Meta
          WhatsApp Cloud API.
        </p>
      </footer>
    </div>
  );
}
