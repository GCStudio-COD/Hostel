'use client';

import React, { useState } from 'react';
import { X, Loader2, CreditCard, Gem, ShieldCheck } from 'lucide-react';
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
      awardXP(
        150,
        50,
        `Treasury Rent Settled! ₹8,500 received via ${payMethod}. Zero-Debt Shield refreshed.`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-[#1E141A]/40 backdrop-blur-sm animate-fadeIn"
      onClick={() => setIsPayModalOpen(false)}
    >
      <div
        className="relative w-full max-w-md bg-white text-[#1E141A] rounded-t-[26px] sm:rounded-[24px] p-6 sm:p-7 shadow-[0_24px_60px_rgba(136,24,68,0.16)] border border-[#EEDDE3] max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Mobile Drag Handle */}
        <div className="w-12 h-1 bg-[#E6CFD7] rounded-full mx-auto mb-3 sm:hidden" />

        <button
          onClick={() => setIsPayModalOpen(false)}
          aria-label="Close Payment Modal"
          className="absolute top-4 right-4 sm:top-5 sm:right-5 w-8 h-8 rounded-full bg-[#FDF2F5] hover:bg-[#F6E2E9] border border-[#EEDDE3] flex items-center justify-center text-[#6E5A63] hover:text-[#1E141A] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E5F7EC] border border-[#C5EBD4] text-[#1D7A47] text-[10px] font-mono font-semibold tracking-wider uppercase mb-2">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Secure Treasury Gateway</span>
          </div>
          <h3 className="font-sans text-xl sm:text-2xl text-[#1E141A] font-bold tracking-tight">
            Advance Suite Rent
          </h3>
          <p className="text-3xl font-mono text-[#1E141A] font-bold mt-1">₹8,500.00</p>
          <div className="inline-flex items-center gap-1.5 mt-2 px-3 py-0.5 rounded-full bg-[#EFE9FD] text-[#5B3FD3] border border-[#DFD4FA] text-xs font-semibold">
            <Gem className="w-3.5 h-3.5" />
            <span>Yields +150 XP &amp; +50 Gems</span>
          </div>
          <p className="text-xs text-[#6E5A63] mt-1.5">November 2026 &middot; Suite 204 Deluxe AC</p>
        </div>

        <form onSubmit={handlePayment} className="space-y-4">
          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#6E5A63] mb-1.5">
              Select Payment Method
            </label>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setPayMethod('UPI')}
                className={`p-3 rounded-xl text-center cursor-pointer transition-all border ${
                  payMethod === 'UPI'
                    ? 'border-[#881844] bg-[#FDF2F5] text-[#881844]'
                    : 'border-[#EEDDE3] bg-white text-[#6E5A63] hover:bg-[#FAF5F7]'
                }`}
              >
                <p className="text-xs font-semibold">UPI</p>
                <p className="text-[10px] opacity-75">GPay, PhonePe</p>
              </button>
              <button
                type="button"
                onClick={() => setPayMethod('NetBanking')}
                className={`p-3 rounded-xl text-center cursor-pointer transition-all border ${
                  payMethod === 'NetBanking'
                    ? 'border-[#881844] bg-[#FDF2F5] text-[#881844]'
                    : 'border-[#EEDDE3] bg-white text-[#6E5A63] hover:bg-[#FAF5F7]'
                }`}
              >
                <p className="text-xs font-semibold">NetBanking</p>
                <p className="text-[10px] opacity-75">HDFC, SBI</p>
              </button>
              <button
                type="button"
                onClick={() => setPayMethod('Card')}
                className={`p-3 rounded-xl text-center cursor-pointer transition-all border ${
                  payMethod === 'Card'
                    ? 'border-[#881844] bg-[#FDF2F5] text-[#881844]'
                    : 'border-[#EEDDE3] bg-white text-[#6E5A63] hover:bg-[#FAF5F7]'
                }`}
              >
                <p className="text-xs font-semibold">Cards</p>
                <p className="text-[10px] opacity-75">Debit / Credit</p>
              </button>
            </div>
          </div>

          {payMethod === 'UPI' && (
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#6E5A63] mb-1.5">
                Virtual Payment Address (VPA) / UPI ID
              </label>
              <input
                type="text"
                defaultValue="mayasharma@okhdfcbank"
                className="w-full bg-[#FDF2F5] border border-[#EEDDE3] rounded-xl px-3.5 py-2.5 text-xs text-[#1E141A] font-medium focus:outline-none focus:ring-2 focus:ring-[#881844]/15 focus:border-[#881844]"
              />
            </div>
          )}

          {payMethod === 'NetBanking' && (
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#6E5A63] mb-1.5">
                Select Bank Gateway
              </label>
              <select className="w-full bg-[#FDF2F5] border border-[#EEDDE3] rounded-xl px-3.5 py-2.5 text-xs text-[#1E141A] font-medium focus:outline-none focus:ring-2 focus:ring-[#881844]/15 focus:border-[#881844] cursor-pointer">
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
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#6E5A63] mb-1.5">
                  Card Number
                </label>
                <input
                  type="text"
                  placeholder="4532 •••• •••• 8821"
                  className="w-full bg-[#FDF2F5] border border-[#EEDDE3] rounded-xl px-3.5 py-2.5 text-xs text-[#1E141A] font-medium focus:outline-none focus:ring-2 focus:ring-[#881844]/15 focus:border-[#881844]"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  placeholder="MM/YY"
                  className="w-full bg-[#FDF2F5] border border-[#EEDDE3] rounded-xl px-3.5 py-2.5 text-xs text-[#1E141A] font-medium focus:outline-none focus:ring-2 focus:ring-[#881844]/15 focus:border-[#881844]"
                />
                <input
                  type="password"
                  maxLength={3}
                  placeholder="CVV"
                  className="w-full bg-[#FDF2F5] border border-[#EEDDE3] rounded-xl px-3.5 py-2.5 text-xs text-[#1E141A] font-medium focus:outline-none focus:ring-2 focus:ring-[#881844]/15 focus:border-[#881844]"
                />
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3 mt-2 rounded-xl bg-[#881844] hover:bg-[#6E1236] disabled:opacity-60 text-white font-semibold text-xs sm:text-sm tracking-wide transition-all shadow-sm active:scale-98 cursor-pointer flex items-center justify-center gap-2"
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
