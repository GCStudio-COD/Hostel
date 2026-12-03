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
        name: res.resident?.name || 'Saltmere Resident',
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
    <div className="min-h-screen bg-linen font-roboto text-primary flex flex-col justify-between selection:bg-primary selection:text-white">
      {/* ========================================================================= */}
      {/* 1. TOP EDITORIAL BRAND HEADER                                             */}
      {/* ========================================================================= */}
      <header className="w-full bg-linen border-b border-primary/10 py-4 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2.5 select-none">
            <div className="relative w-8 h-8 rounded-xl overflow-hidden flex items-center justify-center">
              <Image
                src="/logo.png"
                alt="Saltmere Logo"
                width={32}
                height={32}
                className="w-full h-full object-contain"
                priority
              />
            </div>
            <div className="flex flex-col">
              <span className="font-luxury text-xl font-medium tracking-tight text-primary leading-none">
                Saltmere
              </span>
              <span className="text-[9px] uppercase tracking-widest font-semibold text-primary/60 -mt-0.5">
                Hostel &amp; Residence
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="inline-flex items-center text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-primary/70 bg-primary/5 border border-primary/10 px-3 py-1 rounded-full select-none">
              Resident Access Portal
            </span>
          </div>
        </div>
      </header>

      {/* ========================================================================= */}
      {/* 2. AUTHENTICATION CARD WORKSPACE                                          */}
      {/* ========================================================================= */}
      <main className="flex-1 flex items-center justify-center py-10 sm:py-14 px-4 sm:px-6">
        <div className="w-full max-w-md bg-card rounded-[32px] sm:rounded-[38px] p-6 sm:p-9 shadow-xl border border-primary/15 relative overflow-hidden">
          {/* Subtle top ambient decorative stripe */}
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#25D366] via-primary to-sand" />

          {/* ================= STEP 1: ENTER MOBILE NUMBER ================= */}
          {step === 'PHONE' && (
            <div className="space-y-6">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-[10px] font-semibold tracking-wider uppercase">
                  <MessageSquare className="w-3.5 h-3.5 text-[#128C7E]" />
                  <span>WhatsApp OTP Login</span>
                </div>
                <h1 className="font-luxury text-3xl sm:text-4xl font-normal text-primary tracking-tight">
                  Resident Portal Login
                </h1>
                <p className="text-xs sm:text-sm text-primary/70 leading-relaxed font-normal">
                  Enter your WhatsApp mobile number and we&apos;ll send a 6-digit One-Time
                  Password directly to your WhatsApp.
                </p>
              </div>

              <form onSubmit={handleSendOtp} className="space-y-4">
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-primary/70 mb-1.5">
                    WhatsApp Mobile Number
                  </label>
                  <div className="flex items-center rounded-2xl bg-white border border-primary/20 focus-within:border-primary focus-within:ring-1 focus-within:ring-primary transition-all overflow-hidden shadow-2xs">
                    <select
                      value={countryCode}
                      onChange={(e) => setCountryCode(e.target.value)}
                      className="bg-transparent pl-3 pr-2 py-3 text-xs font-semibold text-primary border-r border-primary/15 focus:outline-none cursor-pointer"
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
                      className="w-full px-3.5 py-3 text-sm text-primary placeholder:text-stone-400 focus:outline-none font-mono"
                    />
                  </div>
                </div>

                {errorMessage && (
                  <div className="flex items-start gap-2 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 rounded-full bg-[#128C7E] hover:bg-[#0e7367] disabled:opacity-60 text-white font-medium text-xs sm:text-sm tracking-wide transition-all shadow-md active:scale-98 cursor-pointer flex items-center justify-center gap-2"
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

              <div className="pt-2 border-t border-primary/10 text-center">
                <p className="text-[11px] text-primary/60 leading-relaxed font-normal">
                  Your 6-digit verification code will arrive directly in WhatsApp within seconds.
                </p>
              </div>
            </div>
          )}

          {/* ================= STEP 2: ENTER 6-DIGIT OTP ================= */}
          {step === 'OTP' && (
            <div className="space-y-6">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-[10px] font-semibold tracking-wider uppercase">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
                  <span>OTP Sent via WhatsApp</span>
                </div>
                <h1 className="font-luxury text-3xl sm:text-4xl font-normal text-primary tracking-tight">
                  Enter 6-Digit Code
                </h1>
                <p className="text-xs sm:text-sm text-primary/70 leading-relaxed">
                  We sent a 6-digit verification code on WhatsApp to{' '}
                  <strong className="text-primary font-mono">{getFullPhone()}</strong>.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setStep('PHONE');
                    setErrorMessage(null);
                  }}
                  className="text-xs text-primary font-medium underline underline-offset-2 hover:opacity-75 transition-opacity cursor-pointer inline-block"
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
                        className="w-11 sm:w-13 h-13 sm:h-14 text-center font-mono text-xl sm:text-2xl font-bold bg-white border border-primary/25 rounded-2xl focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none transition-all shadow-2xs text-primary"
                      />
                    ))}
                  </div>
                </div>

                {errorMessage && (
                  <div className="flex items-start gap-2 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 rounded-full bg-primary hover:bg-primary-dark disabled:opacity-60 text-white font-medium text-xs sm:text-sm tracking-wide transition-all shadow-md active:scale-98 cursor-pointer flex items-center justify-center gap-2"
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

              <div className="text-center pt-1 border-t border-primary/10">
                {countdown > 0 ? (
                  <p className="text-xs text-primary/60">
                    Resend WhatsApp OTP in{' '}
                    <span className="font-mono font-semibold text-primary">{countdown}s</span>
                  </p>
                ) : (
                  <button
                    type="button"
                    disabled={isSubmitting}
                    onClick={() => handleSendOtp()}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#128C7E] hover:underline cursor-pointer disabled:opacity-50"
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
              <div className="w-16 h-16 rounded-full bg-emerald-600 text-white flex items-center justify-center mx-auto shadow-md">
                <Check className="w-8 h-8" />
              </div>

              <div className="space-y-1">
                <span className="text-[10px] uppercase tracking-widest font-semibold text-emerald-800">
                  WhatsApp Verification Complete
                </span>
                <h2 className="font-luxury text-3xl font-normal text-primary">
                  Welcome Back, {residentProfile?.name || 'Resident'}
                </h2>
                <p className="text-xs sm:text-sm text-primary/70 max-w-xs mx-auto">
                  Assigned Room:{' '}
                  <strong className="text-primary font-semibold">
                    {residentProfile?.roomNumber || 'Resident'}
                  </strong>
                </p>
              </div>

              <div className="flex items-center justify-center gap-2 pt-2 text-xs text-primary/60">
                <Loader2 className="w-4 h-4 animate-spin text-primary" />
                <span>Redirecting to your Resident Portal workspace...</span>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* ========================================================================= */}
      {/* 3. FOOTER LEGAL & DESK NOTE                                               */}
      {/* ========================================================================= */}
      <footer className="w-full py-4 text-center text-xs text-primary/60 border-t border-primary/10">
        <p>
          &copy; 2026 Saltmere Hostel &amp; Co-Living Residence. Verified via Official Meta WhatsApp
          Cloud API.
        </p>
      </footer>
    </div>
  );
}
