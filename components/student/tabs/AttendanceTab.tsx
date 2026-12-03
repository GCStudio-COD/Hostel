'use client';

import React from 'react';
import { KeyRound, Moon, ShieldCheck, Flame, Compass } from 'lucide-react';
import { useStudent } from '../StudentContext';

export function AttendanceTab() {
  const { setIsGatePassModalOpen, streakDays } = useStudent();

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-[22px] border border-[#EEDDE3] p-5 sm:p-7 shadow-[0_1px_3px_rgba(136,24,68,0.04)]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-5 border-b border-[#F4E8EC]">
          <div>
            <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#9A5B13] bg-[#FDF3E3] border border-[#F6DFB8] px-3 py-1 rounded-full inline-flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5" />
              Fast Travel &amp; Gate Turnstiles
            </span>
            <h2 className="font-sans text-xl sm:text-2xl text-[#1E141A] font-bold mt-2">
              Gate Passes &amp; Biometric Records
            </h2>
            <p className="text-xs sm:text-sm text-[#6E5A63] mt-1">
              Digital biometric clock-in logs, night curfew streaks &amp; weekend departure
              clearances.
            </p>
          </div>
          <button
            onClick={() => setIsGatePassModalOpen(true)}
            className="px-5 py-2.5 rounded-xl bg-[#881844] hover:bg-[#6E1236] text-white text-xs font-semibold transition-all shadow-2xs active:scale-98 cursor-pointer self-start sm:self-auto inline-flex items-center gap-2"
          >
            <KeyRound className="w-3.5 h-3.5" />
            <span>Apply For Fast Travel Pass</span>
          </button>
        </div>

        {/* Curfew Radar Quick Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 mb-6">
          <div className="p-4 rounded-2xl bg-[#FDF2F5] border border-[#F3E2E8] text-center">
            <span className="text-[10px] uppercase font-semibold text-[#9A5B13] inline-flex items-center justify-center gap-1">
              <Flame className="w-3.5 h-3.5 text-[#C26A14] fill-[#C26A14]" />
              Curfew Streak
            </span>
            <p className="text-2xl font-bold text-[#1E141A] mt-1">{streakDays} Days</p>
            <p className="text-[11px] text-[#6E5A63] font-mono mt-0.5">1.5x Multiplier Active</p>
          </div>

          <div className="p-4 rounded-2xl bg-[#FDF2F5] border border-[#F3E2E8] text-center">
            <span className="text-[10px] uppercase font-semibold text-[#1D7A47] inline-flex items-center justify-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" />
              Turnstile Precision
            </span>
            <p className="text-2xl font-bold text-[#1E141A] mt-1">98.4% Safe</p>
            <p className="text-[11px] text-[#6E5A63] font-mono mt-0.5">0 Curfew Violations</p>
          </div>

          <div className="p-4 rounded-2xl bg-[#FDF2F5] border border-[#F3E2E8] text-center">
            <span className="text-[10px] uppercase font-semibold text-[#5B3FD3] inline-flex items-center justify-center gap-1">
              <Moon className="w-3.5 h-3.5" />
              Curfew Bell Radar
            </span>
            <p className="text-2xl font-bold text-[#1E141A] mt-1 font-mono">22:00 PM</p>
            <p className="text-[11px] text-[#6E5A63] font-mono mt-0.5">Night Shield Active</p>
          </div>
        </div>

        {/* Passes History */}
        <div className="space-y-3">
          <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-[#6E5A63]">
            Recent Approved Digital Out-Passes
          </h3>
          {[
            {
              id: 'FP-8812',
              dest: 'Family Residence, Indiranagar',
              timing: 'Fri 18:00 – Sun 20:30',
              status: 'COMPLETED',
              badge: 'bg-[#E5F7EC] text-[#1D7A47] border-[#C5EBD4]',
            },
            {
              id: 'FP-7910',
              dest: 'Central Library Study Pod',
              timing: 'Wed 19:30 – Wed 21:45',
              status: 'ON TIME',
              badge: 'bg-[#EFE9FD] text-[#5B3FD3] border-[#DFD4FA]',
            },
          ].map((pass) => (
            <div
              key={pass.id}
              className="p-4 rounded-2xl bg-[#FDF2F5] border border-[#F3E2E8] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-mono text-xs font-semibold text-[#881844] bg-white border border-[#EEDDE3] px-2.5 py-0.5 rounded-lg">
                    {pass.id}
                  </span>
                  <span className="text-sm font-semibold text-[#1E141A]">{pass.dest}</span>
                </div>
                <p className="text-xs text-[#6E5A63] mt-1 font-mono">{pass.timing}</p>
              </div>
              <span
                className={`px-3 py-1 rounded-full text-[11px] font-semibold border ${pass.badge} self-start sm:self-auto`}
              >
                {pass.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
