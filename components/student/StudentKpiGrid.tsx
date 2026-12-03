'use client';

import React from 'react';
import { Home, CreditCard, Flame, Wrench, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useStudent } from './StudentContext';

export function StudentKpiGrid() {
  const { setActiveTab, streakDays } = useStudent();

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
      {/* Card 1: Sanctuary Base */}
      <div
        onClick={() => setActiveTab('room')}
        className="bg-white rounded-[20px] border border-[#EEDDE3] hover:border-[#D7B3C0] p-4 sm:p-5 transition-all duration-150 shadow-[0_1px_3px_rgba(136,24,68,0.04)] hover:shadow-[0_4px_14px_rgba(136,24,68,0.08)] cursor-pointer group"
      >
        <div className="flex items-center justify-between mb-3.5">
          <span className="text-[11px] font-semibold text-[#881844] bg-[#FDF2F5] border border-[#EEDDE3] px-2.5 py-1 rounded-full inline-flex items-center gap-1.5">
            <Home className="w-3.5 h-3.5" />
            Base Station
          </span>
        </div>
        <h3 className="font-sans text-xl sm:text-2xl text-[#1E141A] font-bold leading-tight">
          Suite 204
        </h3>
        <p className="text-xs text-[#6E5A63] mt-1 truncate">Bed A &middot; Balcony Terrace</p>
        <div className="mt-4 pt-3 border-t border-[#F4E8EC] flex items-center justify-between text-xs">
          <span className="text-[#1D7A47] inline-flex items-center gap-1 font-medium truncate">
            <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">Zara K. (100%)</span>
          </span>
          <span className="text-[#881844] group-hover:translate-x-0.5 inline-flex items-center gap-0.5 shrink-0 transition-transform font-semibold">
            <span>View</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </div>
      </div>

      {/* Card 2: Treasury Vault */}
      <div
        onClick={() => setActiveTab('fees')}
        className="bg-white rounded-[20px] border border-[#EEDDE3] hover:border-[#D7B3C0] p-4 sm:p-5 transition-all duration-150 shadow-[0_1px_3px_rgba(136,24,68,0.04)] hover:shadow-[0_4px_14px_rgba(136,24,68,0.08)] cursor-pointer group"
      >
        <div className="flex items-center justify-between mb-3.5">
          <span className="text-[11px] font-semibold text-[#1D7A47] bg-[#E5F7EC] border border-[#C5EBD4] px-2.5 py-1 rounded-full inline-flex items-center gap-1.5">
            <CreditCard className="w-3.5 h-3.5" />
            Treasury
          </span>
        </div>
        <h3 className="font-sans text-xl sm:text-2xl text-[#1E141A] font-bold leading-tight font-mono">
          ₹0.00 Due
        </h3>
        <p className="text-xs text-[#6E5A63] mt-1 truncate">Next Rent: Nov 05 (8.5k)</p>
        <div className="mt-4 pt-3 border-t border-[#F4E8EC] flex items-center justify-between text-xs">
          <span className="text-[#5B3FD3] font-mono font-medium truncate">+300 XP Settled</span>
          <span className="text-[#881844] group-hover:translate-x-0.5 inline-flex items-center gap-0.5 shrink-0 transition-transform font-semibold">
            <span>Vault</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </div>
      </div>

      {/* Card 3: Curfew Streak */}
      <div
        onClick={() => setActiveTab('attendance')}
        className="bg-white rounded-[20px] border border-[#EEDDE3] hover:border-[#D7B3C0] p-4 sm:p-5 transition-all duration-150 shadow-[0_1px_3px_rgba(136,24,68,0.04)] hover:shadow-[0_4px_14px_rgba(136,24,68,0.08)] cursor-pointer group"
      >
        <div className="flex items-center justify-between mb-3.5">
          <span className="text-[11px] font-semibold text-[#9A5B13] bg-[#FDF3E3] border border-[#F6DFB8] px-2.5 py-1 rounded-full inline-flex items-center gap-1.5">
            <Flame className="w-3.5 h-3.5 text-[#C26A14] fill-[#C26A14]" />
            Curfew Streak
          </span>
        </div>
        <h3 className="font-sans text-xl sm:text-2xl text-[#1E141A] font-bold leading-tight">
          {streakDays} Days
        </h3>
        <p className="text-xs text-[#6E5A63] mt-1 truncate">Curfew: 22:00 PM (1.5x Boost)</p>
        <div className="mt-4 pt-3 border-t border-[#F4E8EC] flex items-center justify-between text-xs">
          <span className="text-[#6E5A63] font-mono font-medium truncate">Turnstile: 98.4% Safe</span>
          <span className="text-[#881844] group-hover:translate-x-0.5 inline-flex items-center gap-0.5 shrink-0 transition-transform font-semibold">
            <span>Pass</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </div>
      </div>

      {/* Card 4: Base Facilities */}
      <div
        onClick={() => setActiveTab('maintenance')}
        className="bg-white rounded-[20px] border border-[#EEDDE3] hover:border-[#D7B3C0] p-4 sm:p-5 transition-all duration-150 shadow-[0_1px_3px_rgba(136,24,68,0.04)] hover:shadow-[0_4px_14px_rgba(136,24,68,0.08)] cursor-pointer group"
      >
        <div className="flex items-center justify-between mb-3.5">
          <span className="text-[11px] font-semibold text-[#5B3FD3] bg-[#EFE9FD] border border-[#DFD4FA] px-2.5 py-1 rounded-full inline-flex items-center gap-1.5">
            <Wrench className="w-3.5 h-3.5" />
            Base Status
          </span>
        </div>
        <h3 className="font-sans text-xl sm:text-2xl text-[#1E141A] font-bold leading-tight">
          0 Glitches
        </h3>
        <p className="text-xs text-[#6E5A63] mt-1 truncate">AC Unit: 21°C Operational</p>
        <div className="mt-4 pt-3 border-t border-[#F4E8EC] flex items-center justify-between text-xs">
          <span className="text-[#1D7A47] font-mono font-medium truncate">All Systems 100%</span>
          <span className="text-[#881844] group-hover:translate-x-0.5 inline-flex items-center gap-0.5 shrink-0 transition-transform font-semibold">
            <span>SOS</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </div>
      </div>
    </div>
  );
}
