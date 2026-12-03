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
  ExternalLink,
  Copy,
  RefreshCw,
} from 'lucide-react';
import { api } from '../../lib/api';

type LoginStep = 'PHONE' | 'WHATSAPP_TRIGGER' | 'OTP' | 'SUCCESS';

interface WhatsAppSessionInfo {
  sessionId: string;
  challengeCode: string;
  prefilledMessage: string;
  whatsappUrl: string;
  businessPhone: string;
}

export default function LoginPage() {
  const router = useRouter();

  // Multi-step state: 'PHONE' | 'WHATSAPP_TRIGGER' | 'OTP' | 'SUCCESS'
  const [step, setStep] = useState<LoginStep>('PHONE');

  // Phone input state
  const [countryCode, setCountryCode] = useState('+91');
  const [phoneNumber, setPhoneNumber] = useState('');

  // Active WhatsApp Reply-to-Verify session
  const [session, setSession] = useState<WhatsAppSessionInfo | null>(null);
  const [copiedMessage, setCopiedMessage] = useState(false);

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
    if ((step === 'OTP' || step === 'WHATSAPP_TRIGGER') && countdown > 0) {
      timer = setInterval(() => setCountdown((c) => Math.max(0, c - 1)), 1000);
    }
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [step, countdown]);

  // Poll webhook status while waiting for the resident to send the WhatsApp message
  useEffect(() => {
    if (step !== 'WHATSAPP_TRIGGER' || !session?.sessionId) return;

    let cancelled = false;

    const checkStatus = async () => {
      try {
        const res = await api.getOtpStatus(session.sessionId);
        if (cancelled) return;

        if (res.error) {
          setErrorMessage(res.error);
        }

        if (res.status === 'OTP_SENT') {
          setErrorMessage(null);
          setOtpDigits(['', '', '', '', '', '']);
          setStep('OTP');
          setTimeout(() => {
            otpInputRefs.current[0]?.focus();
          }, 150);
        } else if (res.status === 'EXPIRED') {
          setErrorMessage('Verification session expired. Please request a new WhatsApp code.');
        }
      } catch {
        // Ignore transient network poll hiccups; user can retry or click manual entry
      }
    };

    const interval = setInterval(checkStatus, 2500);
    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, [step, session?.sessionId]);

  const getFullPhone = () => `${countryCode} ${phoneNumber.replace(/[^0-9]/g, '')}`;

  // Step 1: Initialize WhatsApp Reply-to-Verify session
  const handleStartWhatsAppOtp = async (e?: React.FormEvent) => {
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
      setSession({
        sessionId: res.sessionId,
        challengeCode: res.challengeCode,
        prefilledMessage: res.prefilledMessage,
        whatsappUrl: res.whatsappUrl,
        businessPhone: res.businessPhone,
      });
      setOtpDigits(['', '', '', '', '', '']);
      setCountdown(30);
      setStep('WHATSAPP_TRIGGER');
    } catch (err: unknown) {
      const message =
        err instanceof Error
          ? err.message
          : 'Unable to start WhatsApp verification. Please try again.';
      setErrorMessage(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Copy pre-filled verification text for users on desktop without WhatsApp Web
  const handleCopyVerificationText = async () => {
    if (!session?.prefilledMessage) return;
    try {
      await navigator.clipboard.writeText(session.prefilledMessage);
      setCopiedMessage(true);
      setTimeout(() => setCopiedMessage(false), 2000);
    } catch {
      // Clipboard API unavailable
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

  // Step 3: Verify 6-digit OTP against server
  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    const enteredCode = otpDigits.join('');

    if (!session?.sessionId) {
      setErrorMessage('Verification session expired. Please request a new WhatsApp code.');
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
      const res = await api.verifyOtp(session.sessionId, fullPhone, enteredCode);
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
                  <span>Official WhatsApp OTP</span>
                </div>
                <h1 className="font-luxury text-3xl sm:text-4xl font-normal text-primary tracking-tight">
                  Resident Portal Login
                </h1>
                <p className="text-xs sm:text-sm text-primary/70 leading-relaxed font-normal">
                  Enter your registered WhatsApp mobile number to receive a real One-Time Password
                  (OTP) directly on WhatsApp.
                </p>
              </div>

              <form onSubmit={handleStartWhatsAppOtp} className="space-y-4">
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
                      <span>Preparing WhatsApp Verification...</span>
                    </>
                  ) : (
                    <>
                      <MessageSquare className="w-4 h-4" />
                      <span>Continue with WhatsApp</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>

              <div className="pt-2 border-t border-primary/10 text-center">
                <p className="text-[11px] text-primary/60 leading-relaxed font-normal">
                  Make sure this number has an active WhatsApp account. We will reply with your
                  6-digit login code at no cost.
                </p>
              </div>
            </div>
          )}

          {/* ================= STEP 2: SEND PRE-FILLED WHATSAPP MESSAGE ================= */}
          {step === 'WHATSAPP_TRIGGER' && session && (
            <div className="space-y-5">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-[10px] font-semibold tracking-wider uppercase">
                  <MessageSquare className="w-3.5 h-3.5 text-[#128C7E]" />
                  <span>Step 1 of 2 &bull; Trigger OTP</span>
                </div>
                <h1 className="font-luxury text-3xl sm:text-4xl font-normal text-primary tracking-tight">
                  Send WhatsApp Message
                </h1>
                <p className="text-xs sm:text-sm text-primary/70 leading-relaxed">
                  Using <strong className="text-primary font-mono">{getFullPhone()}</strong>, send
                  the pre-filled verification message below. We&apos;ll immediately reply on
                  WhatsApp with your 6-digit OTP.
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

              {/* Primary WhatsApp Deep Link */}
              <a
                href={session.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  // Advance to OTP input right after opening WhatsApp so serverless deployments
                  // never block waiting for cross-instance polling
                  setTimeout(() => {
                    setStep('OTP');
                    setTimeout(() => otpInputRefs.current[0]?.focus(), 120);
                  }, 400);
                }}
                className="w-full py-3.5 px-5 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white font-semibold text-xs sm:text-sm tracking-wide transition-all shadow-md flex items-center justify-center gap-2"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Open WhatsApp &amp; Send</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              {/* Manual / Desktop Fallback Details */}
              <div className="bg-linen/90 border border-primary/15 rounded-2xl p-3.5 space-y-2">
                <div className="flex items-center justify-between text-[11px] text-primary/70">
                  <span>Or message our WhatsApp number from your phone:</span>
                </div>
                <div className="text-xs font-mono font-semibold text-primary">
                  To: {session.businessPhone}
                </div>
                <div className="flex items-center justify-between gap-2 bg-white border border-primary/15 rounded-xl px-3 py-2">
                  <code className="text-[11px] font-mono text-primary break-all">
                    {session.prefilledMessage}
                  </code>
                  <button
                    type="button"
                    onClick={handleCopyVerificationText}
                    className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-primary/10 hover:bg-primary/15 text-primary text-[10px] font-semibold uppercase tracking-wider cursor-pointer transition-colors"
                  >
                    {copiedMessage ? (
                      <>
                        <Check className="w-3 h-3 text-emerald-700" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Live Polling Status */}
              <div className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-emerald-50/70 border border-emerald-200/80 text-emerald-900 text-xs">
                <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse shrink-0" />
                <span>Waiting for your WhatsApp message to send your OTP...</span>
              </div>

              {errorMessage && (
                <div className="flex items-start gap-2 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <div className="flex items-center justify-between pt-2 border-t border-primary/10 text-xs">
                <button
                  type="button"
                  onClick={() => {
                    setErrorMessage(null);
                    setStep('OTP');
                    setTimeout(() => otpInputRefs.current[0]?.focus(), 100);
                  }}
                  className="font-semibold text-primary hover:underline cursor-pointer"
                >
                  Already received OTP?
                </button>

                {countdown > 0 ? (
                  <span className="text-primary/60">
                    New code in <span className="font-mono font-semibold text-primary">{countdown}s</span>
                  </span>
                ) : (
                  <button
                    type="button"
                    disabled={isSubmitting}
                    onClick={() => handleStartWhatsAppOtp()}
                    className="inline-flex items-center gap-1 font-semibold text-[#128C7E] hover:underline cursor-pointer disabled:opacity-50"
                  >
                    <RefreshCw className="w-3 h-3" />
                    <span>Generate New Link</span>
                  </button>
                )}
              </div>
            </div>
          )}

          {/* ================= STEP 3: ENTER 6-DIGIT OTP ================= */}
          {step === 'OTP' && (
            <div className="space-y-6">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-[10px] font-semibold tracking-wider uppercase">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
                  <span>Step 2 of 2 &bull; Verify Identity</span>
                </div>
                <h1 className="font-luxury text-3xl sm:text-4xl font-normal text-primary tracking-tight">
                  Enter 6-Digit Code
                </h1>
                <p className="text-xs sm:text-sm text-primary/70 leading-relaxed">
                  Enter the 6-digit OTP we just replied with on WhatsApp to{' '}
                  <strong className="text-primary font-mono">{getFullPhone()}</strong>.
                </p>
                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() => {
                      setStep('WHATSAPP_TRIGGER');
                      setErrorMessage(null);
                    }}
                    className="text-xs text-[#128C7E] font-medium underline underline-offset-2 hover:opacity-75 transition-opacity cursor-pointer"
                  >
                    Re-open WhatsApp step
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setStep('PHONE');
                      setErrorMessage(null);
                    }}
                    className="text-xs text-primary font-medium underline underline-offset-2 hover:opacity-75 transition-opacity cursor-pointer"
                  >
                    Edit phone number
                  </button>
                </div>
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
                    Request a new WhatsApp code in{' '}
                    <span className="font-mono font-semibold text-primary">{countdown}s</span>
                  </p>
                ) : (
                  <button
                    type="button"
                    disabled={isSubmitting}
                    onClick={() => handleStartWhatsAppOtp()}
                    className="text-xs font-semibold text-[#128C7E] hover:underline cursor-pointer disabled:opacity-50"
                  >
                    Start new WhatsApp verification
                  </button>
                )}
              </div>
            </div>
          )}

          {/* ================= STEP 4: SUCCESS STATE ================= */}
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
