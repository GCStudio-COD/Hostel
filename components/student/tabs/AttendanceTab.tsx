'use client';

import React from 'react';
import { Calendar, KeyRound, CheckCircle2, Moon, ShieldCheck, Flame, Compass, Clock } from 'lucide-react';
import { useStudent } from '../StudentContext';

export function AttendanceTab() {
  const { setIsGatePassModalOpen, streakDays } = useStudent();

  return (
    <div className="space-y-6">
      <div className="bg-white/80 backdrop-blur-xl rounded-3xl border border-white/80 p-6 sm:p-8 md:p-10 shadow-[0_8px_30px_rgba(31,38,135,0.05)]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-6 border-b border-slate-100">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-orange-700 bg-orange-50 border border-orange-200/70 px-3 py-1 rounded-full inline-flex items-center gap-1.5 shadow-2xs">
              <Compass className="w-3.5 h-3.5 text-orange-600" />
              Fast Travel &amp; Gate Turnstiles
            </span>
            <h2 className="font-sans text-2xl sm:text-3xl text-slate-900 font-extrabold mt-2">
              Gate Passes &amp; Biometric Records
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1 font-medium">
              Digital biometric clock-in logs, night curfew streaks &amp; weekend departure clearances.
            </p>
          </div>
          <button
            onClick={() => setIsGatePassModalOpen(true)}
            className="px-6 py-2.5 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white text-xs font-bold tracking-wide transition-all shadow-sm shadow-indigo-500/20 active:scale-95 cursor-pointer self-start sm:self-auto flex items-center gap-2 border border-white/20"
          >
            <KeyRound className="w-3.5 h-3.5" />
            <span>Apply For Fast Travel Pass</span>
          </button>
        </div>

        {/* Curfew Radar Quick Stats (Frosted Glass Cards) */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
          <div className="p-4 rounded-2xl bg-orange-50/50 border border-orange-200/70 text-center shadow-2xs">
            <span className="text-[10px] uppercase font-bold text-orange-700 flex items-center justify-center gap-1">
              <Flame className="w-3.5 h-3.5 text-orange-500 fill-orange-500" />
              Curfew Streak
            </span>
            <p className="text-2xl font-extrabold text-orange-700 mt-0.5">{streakDays} Days</p>
            <p className="text-[10px] text-orange-600/80 font-medium font-mono">1.5x Multiplier Active</p>
          </div>

          <div className="p-4 rounded-2xl bg-emerald-50/50 border border-emerald-200/70 text-center shadow-2xs">
            <span className="text-[10px] uppercase font-bold text-emerald-700 flex items-center justify-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              Turnstile Precision
            </span>
            <p className="text-2xl font-extrabold text-emerald-700 mt-0.5">98.4% Safe</p>
            <p className="text-[10px] text-emerald-600/80 font-medium font-mono">0 Curfew Violations</p>
          </div>

          <div className="p-4 rounded-2xl bg-indigo-50/50 border border-indigo-200/70 text-center shadow-2xs">
            <span className="text-[10px] uppercase font-bold text-indigo-700 flex items-center justify-center gap-1">
              <Moon className="w-3.5 h-3.5 text-indigo-600 fill-indigo-600" />
              Curfew Bell Radar
            </span>
            <p className="text-2xl font-extrabold text-indigo-700 mt-0.5">22:00 PM</p>
            <p className="text-[10px] text-indigo-600/80 font-medium font-mono">Night Shield Active</p>
          </div>
        </div>

        {/* Passes History */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Recent Approved Digital Out-Passes
          </h3>
          {[
            { id: 'FP-8812', dest: 'Family Residence, Indiranagar', timing: 'Fri 18:00 – Sun 20:30', status: 'COMPLETED', badge: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
            { id: 'FP-7910', dest: 'Central Library Study Pod', timing: 'Wed 19:30 – Wed 21:45', status: 'ON TIME', badge: 'bg-indigo-50 text-indigo-700 border-indigo-200' },
          ].map((pass) => (
            <div
              key={pass.id}
              className="p-4 rounded-2xl bg-slate-50/70 border border-slate-200/70 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-2xs"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold text-indigo-700 bg-white border border-slate-200 px-2 py-0.5 rounded-md">
                    {pass.id}
                  </span>
                  <span className="text-sm font-bold text-slate-900">{pass.dest}</span>
                </div>
                <p className="text-xs text-slate-500 mt-1 font-medium">{pass.timing}</p>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-bold border ${pass.badge} self-start sm:self-auto`}>
                {pass.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
