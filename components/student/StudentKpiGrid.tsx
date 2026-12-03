'use client';

import React from 'react';
import { Home, CreditCard, Flame, Wrench, ShieldCheck, ArrowRight, Zap, Trophy, CheckCircle2, Lock, Search } from 'lucide-react';
import { useStudent } from './StudentContext';

export function StudentKpiGrid() {
  const { setActiveTab, streakDays } = useStudent();

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
      {/* Card 1: Sanctuary Base (Candy Lime Accent) */}
      <div
        onClick={() => setActiveTab('room')}
        className="bg-white hover:bg-slate-50/80 rounded-3xl border-2 border-black/10 hover:border-black p-5 sm:p-6 transition-all duration-200 active:scale-95 shadow-[0_6px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_28px_rgba(0,0,0,0.08)] cursor-pointer group relative overflow-hidden"
      >
        <div className="flex items-center justify-between mb-4">
          <span className="text-[11px] font-black uppercase tracking-wider text-black bg-[#E5FE40] border border-black/15 px-3 py-1 rounded-full flex items-center gap-1.5 shadow-2xs">
            <Home className="w-3.5 h-3.5 stroke-[2.5]" />
            Base Station
          </span>
          <div className="w-8 h-8 rounded-full bg-black/5 text-black flex items-center justify-center font-black text-lg group-hover:rotate-45 transition-transform">
            *
          </div>
        </div>
        <h3 className="font-sans text-2xl sm:text-3xl text-black font-black leading-tight">
          Suite 204
        </h3>
        <p className="text-xs text-slate-600 mt-1 truncate font-semibold">
          Bed A · Balcony Terrace
        </p>
        <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold">
          <span className="text-black flex items-center gap-1 font-semibold">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#2CD776] stroke-[3]" />
            Zara K. (100%)
          </span>
          <span className="text-black group-hover:translate-x-1 flex items-center gap-0.5 shrink-0 transition-transform font-black">
            <span>View</span>
            <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
          </span>
        </div>
      </div>

      {/* Card 2: Treasury Vault (Candy Green Accent) */}
      <div
        onClick={() => setActiveTab('fees')}
        className="bg-white hover:bg-slate-50/80 rounded-3xl border-2 border-black/10 hover:border-black p-5 sm:p-6 transition-all duration-200 active:scale-95 shadow-[0_6px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_28px_rgba(0,0,0,0.08)] cursor-pointer group relative overflow-hidden"
      >
        <div className="flex items-center justify-between mb-4">
          <span className="text-[11px] font-black uppercase tracking-wider text-black bg-[#2CD776] border border-black/15 px-3 py-1 rounded-full flex items-center gap-1.5 shadow-2xs">
            <CreditCard className="w-3.5 h-3.5 stroke-[2.5]" />
            Treasury
          </span>
          <div className="w-8 h-8 rounded-full bg-black/5 text-black flex items-center justify-center font-black text-sm group-hover:scale-110 transition-transform">
            ?
          </div>
        </div>
        <h3 className="font-sans text-2xl sm:text-3xl text-black font-black leading-tight">
          ₹0.00 Due
        </h3>
        <p className="text-xs text-slate-600 mt-1 truncate font-semibold">
          Next Rent: Nov 05 (8.5k)
        </p>
        <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold">
          <span className="text-black font-mono font-bold">+300 XP Settled</span>
          <span className="text-black group-hover:translate-x-1 flex items-center gap-0.5 shrink-0 transition-transform font-black">
            <span>Vault</span>
            <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
          </span>
        </div>
      </div>

      {/* Card 3: Curfew Streak (Candy Pink Accent) */}
      <div
        onClick={() => setActiveTab('attendance')}
        className="bg-white hover:bg-slate-50/80 rounded-3xl border-2 border-black/10 hover:border-black p-5 sm:p-6 transition-all duration-200 active:scale-95 shadow-[0_6px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_28px_rgba(0,0,0,0.08)] cursor-pointer group relative overflow-hidden"
      >
        <div className="flex items-center justify-between mb-4">
          <span className="text-[11px] font-black uppercase tracking-wider text-black bg-[#F7A3D4] border border-black/15 px-3 py-1 rounded-full flex items-center gap-1.5 shadow-2xs">
            <Flame className="w-3.5 h-3.5 fill-black stroke-black" />
            Curfew Streak
          </span>
          <div className="w-8 h-8 rounded-full bg-black/5 text-black flex items-center justify-center group-hover:scale-110 transition-transform">
            <Lock className="w-4 h-4 stroke-[2.5]" />
          </div>
        </div>
        <h3 className="font-sans text-2xl sm:text-3xl text-black font-black leading-tight">
          {streakDays} Days
        </h3>
        <p className="text-xs text-slate-600 mt-1 truncate font-semibold">
          Curfew: 22:00 PM (1.5x Boost)
        </p>
        <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold">
          <span className="text-black font-mono font-bold">Turnstile: 98.4% Safe</span>
          <span className="text-black group-hover:translate-x-1 flex items-center gap-0.5 shrink-0 transition-transform font-black">
            <span>Pass</span>
            <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
          </span>
        </div>
      </div>

      {/* Card 4: Base Facilities (Candy Sky Blue Accent) */}
      <div
        onClick={() => setActiveTab('maintenance')}
        className="bg-white hover:bg-slate-50/80 rounded-3xl border-2 border-black/10 hover:border-black p-5 sm:p-6 transition-all duration-200 active:scale-95 shadow-[0_6px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_28px_rgba(0,0,0,0.08)] cursor-pointer group relative overflow-hidden"
      >
        <div className="flex items-center justify-between mb-4">
          <span className="text-[11px] font-black uppercase tracking-wider text-black bg-[#74C5FD] border border-black/15 px-3 py-1 rounded-full flex items-center gap-1.5 shadow-2xs">
            <Wrench className="w-3.5 h-3.5 stroke-[2.5]" />
            Base Status
          </span>
          <div className="w-8 h-8 rounded-full bg-black/5 text-black flex items-center justify-center group-hover:scale-110 transition-transform">
            <Search className="w-4 h-4 stroke-[2.5]" />
          </div>
        </div>
        <h3 className="font-sans text-2xl sm:text-3xl text-black font-black leading-tight">
          0 Glitches
        </h3>
        <p className="text-xs text-slate-600 mt-1 truncate font-semibold">
          AC Unit: 21°C Operational
        </p>
        <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold">
          <span className="text-black font-mono font-bold">All Systems 100%</span>
          <span className="text-black group-hover:translate-x-1 flex items-center gap-0.5 shrink-0 transition-transform font-black">
            <span>SOS</span>
            <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
          </span>
        </div>
      </div>
    </div>
  );
}
