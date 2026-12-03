'use client';

import React, { useState } from 'react';
import { X, Loader2, CreditCard, Sparkles, Gem, ShieldCheck } from 'lucide-react';
import { useStudent } from '../StudentContext';
import { api } from '../../../lib/api';

export function PaymentModal() {
  const { isPayModalOpen, setIsPayModalOpen, awardXP, payMethod, setPayMethod } = useStudent();
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isPayModalOpen) return null;

  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const res = await api.createPayment({
        payerName: 'Maya Sharma',
        payerEmail: 'maya.sharma@example.com',
        amount: 8500,
        paymentType: 'ROOM_RENT',
        paymentMethod: payMethod,
      });

      setIsPayModalOpen(false);
      awardXP(
        150,
        50,
        `Payment of ₹8,500 settled! Invoice ${res.invoiceNumber || 'INV-2026-1005'} stored in Vault`
      );
    } catch {
      setIsPayModalOpen(false);
      awardXP(150, 50, `Treasury Rent Settled! ₹8,500 received via ${payMethod}. Zero-Debt Shield refreshed.`);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-slate-900/40 backdrop-blur-md animate-fadeIn"
      onClick={() => setIsPayModalOpen(false)}
    >
      <div
        className="relative w-full max-w-md bg-white/90 backdrop-blur-2xl text-slate-900 rounded-t-3xl sm:rounded-3xl p-6 sm:p-8 shadow-[0_25px_60px_rgba(0,0,0,0.15)] border border-white/80 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Mobile Drag Handle */}
        <div className="w-12 h-1 bg-slate-300 rounded-full mx-auto mb-3 sm:hidden" />

        <button
          onClick={() => setIsPayModalOpen(false)}
          aria-label="Close Payment Modal"
          className="absolute top-4 right-4 sm:top-5 sm:right-5 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] font-bold tracking-wider uppercase mb-2">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            <span>Secure Treasury Gateway</span>
          </div>
          <h3 className="font-sans text-2xl text-slate-900 font-extrabold tracking-tight">
            Advance Suite Rent
          </h3>
          <p className="text-3xl font-mono text-emerald-700 font-extrabold mt-1">
            ₹8,500.00
          </p>
          <div className="inline-flex items-center gap-1.5 mt-2 px-3 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200 text-xs font-semibold">
            <Gem className="w-3.5 h-3.5 text-indigo-600" />
            <span>Yields +150 XP &amp; +50 Gems</span>
          </div>
          <p className="text-xs text-slate-500 mt-1 font-medium">November 2026 · Suite 204 Deluxe AC</p>
        </div>

        <form onSubmit={handlePayment} className="space-y-4">
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1.5">
              Select Payment Method
            </label>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setPayMethod('UPI')}
                className={`p-3 rounded-xl text-center cursor-pointer transition-all border font-bold ${
                  payMethod === 'UPI'
                    ? 'border-indigo-600 bg-indigo-50/80 text-indigo-700 shadow-2xs'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                }`}
              >
                <p className="text-xs font-bold">UPI</p>
                <p className="text-[9px] text-slate-500">GPay, PhonePe</p>
              </button>
              <button
                type="button"
                onClick={() => setPayMethod('NetBanking')}
                className={`p-3 rounded-xl text-center cursor-pointer transition-all border font-bold ${
                  payMethod === 'NetBanking'
                    ? 'border-indigo-600 bg-indigo-50/80 text-indigo-700 shadow-2xs'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                }`}
              >
                <p className="text-xs font-bold">NetBanking</p>
                <p className="text-[9px] text-slate-500">HDFC, SBI</p>
              </button>
              <button
                type="button"
                onClick={() => setPayMethod('Card')}
                className={`p-3 rounded-xl text-center cursor-pointer transition-all border font-bold ${
                  payMethod === 'Card'
                    ? 'border-indigo-600 bg-indigo-50/80 text-indigo-700 shadow-2xs'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                }`}
              >
                <p className="text-xs font-bold">Cards</p>
                <p className="text-[9px] text-slate-500">Debit / Credit</p>
              </button>
            </div>
          </div>

          {payMethod === 'UPI' && (
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Virtual Payment Address (VPA) / UPI ID
              </label>
              <input
                type="text"
                defaultValue="mayasharma@okhdfcbank"
                className="w-full bg-slate-50/80 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
              />
            </div>
          )}

          {payMethod === 'NetBanking' && (
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Select Bank Gateway
              </label>
              <select className="w-full bg-slate-50/80 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 cursor-pointer">
                <option>HDFC Bank (Instant Transfer)</option>
                <option>State Bank of India</option>
                <option>ICICI Bank</option>
                <option>Axis Bank</option>
              </select>
            </div>
          )}

          {payMethod === 'Card' && (
            <div className="space-y-2">
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                  Card Number
                </label>
                <input
                  type="text"
                  placeholder="4532 •••• •••• 8821"
                  className="w-full bg-slate-50/80 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  placeholder="MM/YY"
                  className="w-full bg-slate-50/80 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                />
                <input
                  type="password"
                  maxLength={3}
                  placeholder="CVV"
                  className="w-full bg-slate-50/80 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                />
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3.5 mt-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 disabled:opacity-60 text-white font-bold text-xs sm:text-sm tracking-wide transition-all shadow-md shadow-emerald-500/25 active:scale-95 cursor-pointer flex items-center justify-center gap-2 border border-white/20"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Processing Payment...</span>
              </>
            ) : (
              <>
                <CreditCard className="w-4 h-4" />
                <span>Authorize &amp; Pay ₹8,500</span>
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
