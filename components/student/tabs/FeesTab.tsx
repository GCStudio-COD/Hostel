'use client';

import React, { useState, useEffect } from 'react';
import { Download, CreditCard, Sparkles } from 'lucide-react';
import { useStudent } from '../StudentContext';
import { api, Payment } from '../../../lib/api';

const DEFAULT_SAMPLE_PAYMENTS = [
  { inv: 'INV-2026-1004', desc: 'Suite Rent (October 2026)', tx: 'TXN-98421034', date: '05 Oct 2026', method: 'UPI (Google Pay)', amount: '₹8,500', status: 'SUCCESS' },
  { inv: 'INV-2026-0904', desc: 'Suite Rent (September 2026)', tx: 'TXN-87429182', date: '04 Sep 2026', method: 'NetBanking HDFC', amount: '₹8,500', status: 'SUCCESS' },
  { inv: 'INV-2026-0804', desc: 'Suite Rent (August 2026)', tx: 'TXN-76391024', date: '05 Aug 2026', method: 'UPI (PhonePe)', amount: '₹8,500', status: 'SUCCESS' },
  { inv: 'INV-2026-0701', desc: 'Security Caution Deposit', tx: 'TXN-65198201', date: '28 Jul 2026', method: 'Debit Card', amount: '₹15,000', status: 'SUCCESS' },
  { inv: 'INV-2026-0700', desc: 'Registration & ID Kit', tx: 'TXN-65198200', date: '28 Jul 2026', method: 'Debit Card', amount: '₹2,500', status: 'SUCCESS' },
];

export function FeesTab() {
  const { setIsPayModalOpen, triggerSuccess } = useStudent();
  const [livePayments, setLivePayments] = useState<Payment[]>([]);

  useEffect(() => {
    api
      .getPayments()
      .then((data) => {
        if (data && data.length > 0) {
          setLivePayments(data);
        }
      })
      .catch((err) => {
        console.warn('Could not fetch live payments:', err);
      });
  }, []);

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-[22px] border border-[#EEDDE3] p-5 sm:p-7 shadow-[0_1px_3px_rgba(136,24,68,0.04)]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-5 border-b border-[#F4E8EC]">
          <div>
            <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#1D7A47] bg-[#E5F7EC] border border-[#C5EBD4] px-3 py-1 rounded-full inline-flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              Resident Ledger &amp; Treasury
            </span>
            <h2 className="font-sans text-xl sm:text-2xl text-[#1E141A] font-bold mt-2">
              Dues, Ledger &amp; Digital Receipts
            </h2>
            <p className="text-xs sm:text-sm text-[#6E5A63] mt-1">
              Monthly suite rent, caution deposits, and instant online receipts with payment history.
            </p>
          </div>
          <button
            onClick={() => setIsPayModalOpen(true)}
            className="px-5 py-2.5 rounded-xl bg-[#881844] hover:bg-[#6E1236] text-white text-xs font-semibold transition-all shadow-2xs active:scale-98 cursor-pointer self-start sm:self-auto inline-flex items-center gap-2"
          >
            <CreditCard className="w-4 h-4" />
            <span>Pay Rent / Advance</span>
          </button>
        </div>

        {/* Vault Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 mb-7">
          <div className="p-5 rounded-2xl bg-[#FDF2F5] border border-[#F3E2E8]">
            <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-[#1D7A47] block">
              Current Dues
            </span>
            <p className="font-mono text-2xl sm:text-3xl font-bold text-[#1E141A] mt-1">₹0.00</p>
            <p className="text-[11px] text-[#1D7A47] font-medium mt-1">+300 XP Quest Settled</p>
          </div>

          <div className="p-5 rounded-2xl bg-[#FDF2F5] border border-[#F3E2E8]">
            <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-[#881844] block">
              Next Scheduled Rent
            </span>
            <p className="font-mono text-2xl sm:text-3xl font-bold text-[#1E141A] mt-1">
              ₹8,500.00
            </p>
            <p className="text-[11px] text-[#6E5A63] mt-1">Due Date: 05 November 2026</p>
          </div>

          <div className="p-5 rounded-2xl bg-[#FDF2F5] border border-[#F3E2E8]">
            <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-[#5B3FD3] block">
              Caution Deposit Vault
            </span>
            <p className="font-mono text-2xl sm:text-3xl font-bold text-[#1E141A] mt-1">
              ₹15,000.00
            </p>
            <p className="text-[11px] text-[#6E5A63] mt-1">Secured in Saltmere Treasury</p>
          </div>
        </div>

        {/* Transaction History Table */}
        <div className="overflow-x-auto rounded-2xl border border-[#EEDDE3]">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-[#FDF8FA] border-b border-[#F1E3E8] text-[10px] font-mono font-semibold uppercase tracking-wider text-[#6E5A63]">
                <th className="py-3 px-3.5">Invoice ID</th>
                <th className="py-3 px-3.5">Description</th>
                <th className="py-3 px-3.5">Transaction ID</th>
                <th className="py-3 px-3.5">Date</th>
                <th className="py-3 px-3.5">Method</th>
                <th className="py-3 px-3.5">Amount</th>
                <th className="py-3 px-3.5">Status</th>
                <th className="py-3 px-3.5 text-right">Receipt</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F5EAEE] bg-white">
              {livePayments.length > 0
                ? livePayments.map((p) => (
                    <tr key={p.id} className="hover:bg-[#FDF2F5]/60 transition-colors">
                      <td className="py-3 px-3.5 font-mono font-semibold text-[#881844]">
                        {p.invoiceNumber}
                      </td>
                      <td className="py-3 px-3.5 font-medium text-[#1E141A]">
                        {p.paymentType.replace(/_/g, ' ')}
                      </td>
                      <td className="py-3 px-3.5 font-mono text-[11px] text-[#8B7580]">
                        {p.transactionId}
                      </td>
                      <td className="py-3 px-3.5 text-[#6E5A63]">
                        {new Date(p.paidAt).toLocaleDateString()}
                      </td>
                      <td className="py-3 px-3.5 text-[#6E5A63]">{p.paymentMethod}</td>
                      <td className="py-3 px-3.5 font-mono font-semibold text-[#1E141A]">
                        ₹{p.amount.toLocaleString('en-IN')}
                      </td>
                      <td className="py-3 px-3.5">
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold tracking-wider uppercase bg-[#E5F7EC] text-[#1D7A47] border border-[#C5EBD4]">
                          {p.status}
                        </span>
                      </td>
                      <td className="py-3 px-3.5 text-right">
                        <button
                          onClick={() => triggerSuccess(`Downloaded ${p.invoiceNumber}.pdf receipt`)}
                          className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#881844] hover:underline cursor-pointer"
                        >
                          <Download className="w-3.5 h-3.5" />
                          PDF
                        </button>
                      </td>
                    </tr>
                  ))
                : DEFAULT_SAMPLE_PAYMENTS.map((row, idx) => (
                    <tr key={idx} className="hover:bg-[#FDF2F5]/60 transition-colors">
                      <td className="py-3 px-3.5 font-mono font-semibold text-[#881844]">
                        {row.inv}
                      </td>
                      <td className="py-3 px-3.5 font-medium text-[#1E141A]">{row.desc}</td>
                      <td className="py-3 px-3.5 font-mono text-[11px] text-[#8B7580]">{row.tx}</td>
                      <td className="py-3 px-3.5 text-[#6E5A63]">{row.date}</td>
                      <td className="py-3 px-3.5 text-[#6E5A63]">{row.method}</td>
                      <td className="py-3 px-3.5 font-mono font-semibold text-[#1E141A]">
                        {row.amount}
                      </td>
                      <td className="py-3 px-3.5">
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold tracking-wider uppercase bg-[#E5F7EC] text-[#1D7A47] border border-[#C5EBD4]">
                          {row.status}
                        </span>
                      </td>
                      <td className="py-3 px-3.5 text-right">
                        <button
                          onClick={() => triggerSuccess(`Downloaded ${row.inv}.pdf receipt`)}
                          className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#881844] hover:underline cursor-pointer"
                        >
                          <Download className="w-3.5 h-3.5" />
                          PDF
                        </button>
                      </td>
                    </tr>
                  ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
