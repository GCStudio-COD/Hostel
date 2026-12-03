'use client';

import React, { useState, useEffect } from 'react';
import { Download, CreditCard, Sparkles, CheckCircle2, Zap } from 'lucide-react';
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
    api.getPayments()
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
      <div className="bg-white/80 backdrop-blur-xl rounded-3xl border border-white/80 p-6 sm:p-8 md:p-10 shadow-[0_8px_30px_rgba(31,38,135,0.05)]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-6 border-b border-slate-100">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-200/70 px-3 py-1 rounded-full inline-flex items-center gap-1.5 shadow-2xs">
              <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
              Resident Ledger &amp; Treasury
            </span>
            <h2 className="font-sans text-2xl sm:text-3xl text-slate-900 font-extrabold mt-2">
              Dues, Ledger &amp; Digital Receipts
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1 font-medium">
              Monthly suite rent, caution deposits, and instant online receipts with payment history.
            </p>
          </div>
          <button
            onClick={() => setIsPayModalOpen(true)}
            className="px-6 py-2.5 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white text-xs font-bold tracking-wide transition-all shadow-sm shadow-emerald-500/20 active:scale-95 cursor-pointer self-start sm:self-auto flex items-center gap-2 border border-white/20"
          >
            <CreditCard className="w-4 h-4" />
            <span>Pay Rent / Advance</span>
          </button>
        </div>

        {/* Vault Summary Cards (Frosted Glass) */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="p-5 rounded-2xl bg-emerald-50/50 border border-emerald-200/80 shadow-2xs">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-700 block">
              Current Dues
            </span>
            <p className="font-sans text-3xl font-extrabold text-emerald-700 mt-1">
              ₹0.00
            </p>
            <p className="text-[11px] text-emerald-600 font-medium mt-1">+300 XP Quest Settled</p>
          </div>

          <div className="p-5 rounded-2xl bg-indigo-50/50 border border-indigo-200/80 shadow-2xs">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-indigo-700 block">
              Next Scheduled Rent
            </span>
            <p className="font-sans text-3xl font-extrabold text-slate-900 mt-1">
              ₹8,500.00
            </p>
            <p className="text-[11px] text-slate-500 font-medium mt-1">Due Date: 05 November 2026</p>
          </div>

          <div className="p-5 rounded-2xl bg-cyan-50/50 border border-cyan-200/80 shadow-2xs">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-cyan-700 block">
              Caution Deposit Vault
            </span>
            <p className="font-sans text-3xl font-extrabold text-cyan-800 mt-1">
              ₹15,000.00
            </p>
            <p className="text-[11px] text-slate-500 font-medium mt-1">Secured in Saltmere Treasury</p>
          </div>
        </div>

        {/* Transaction History Table */}
        <div className="overflow-x-auto rounded-2xl border border-slate-200/80 shadow-2xs">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50/80 border-b border-slate-200/70 text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500">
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
            <tbody className="divide-y divide-slate-100 bg-white/70">
              {livePayments.length > 0
                ? livePayments.map((p) => (
                    <tr key={p.id} className="hover:bg-slate-50/60 transition-colors">
                      <td className="py-3 px-3.5 font-mono font-bold text-indigo-600">{p.invoiceNumber}</td>
                      <td className="py-3 px-3.5 font-medium text-slate-900">{p.paymentType.replace(/_/g, ' ')}</td>
                      <td className="py-3 px-3.5 font-mono text-[11px] text-slate-400">{p.transactionId}</td>
                      <td className="py-3 px-3.5 text-slate-600">{new Date(p.paidAt).toLocaleDateString()}</td>
                      <td className="py-3 px-3.5 text-slate-600">{p.paymentMethod}</td>
                      <td className="py-3 px-3.5 font-bold text-slate-900">₹{p.amount.toLocaleString('en-IN')}</td>
                      <td className="py-3 px-3.5">
                        <span className="px-2.5 py-0.5 rounded-full text-[9px] font-mono font-bold tracking-wider uppercase bg-emerald-50 text-emerald-700 border border-emerald-200">
                          {p.status}
                        </span>
                      </td>
                      <td className="py-3 px-3.5 text-right">
                        <button
                          onClick={() => triggerSuccess(`Downloaded ${p.invoiceNumber}.pdf receipt`)}
                          className="inline-flex items-center gap-1 text-[11px] font-bold text-indigo-600 hover:text-indigo-800 hover:underline cursor-pointer"
                        >
                          <Download className="w-3.5 h-3.5" />
                          PDF
                        </button>
                      </td>
                    </tr>
                  ))
                : DEFAULT_SAMPLE_PAYMENTS.map((row, idx) => (
                    <tr key={idx} className="hover:bg-slate-50/60 transition-colors">
                      <td className="py-3 px-3.5 font-mono font-bold text-indigo-600">{row.inv}</td>
                      <td className="py-3 px-3.5 font-medium text-slate-900">{row.desc}</td>
                      <td className="py-3 px-3.5 font-mono text-[11px] text-slate-400">{row.tx}</td>
                      <td className="py-3 px-3.5 text-slate-600">{row.date}</td>
                      <td className="py-3 px-3.5 text-slate-600">{row.method}</td>
                      <td className="py-3 px-3.5 font-bold text-slate-900">{row.amount}</td>
                      <td className="py-3 px-3.5">
                        <span className="px-2.5 py-0.5 rounded-full text-[9px] font-mono font-bold tracking-wider uppercase bg-emerald-50 text-emerald-700 border border-emerald-200">
                          {row.status}
                        </span>
                      </td>
                      <td className="py-3 px-3.5 text-right">
                        <button
                          onClick={() => triggerSuccess(`Downloaded ${row.inv}.pdf receipt`)}
                          className="inline-flex items-center gap-1 text-[11px] font-bold text-indigo-600 hover:text-indigo-800 hover:underline cursor-pointer"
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
