'use client';

import React from 'react';
import { KeyRound, Wrench, Wifi, Check, Sparkles, Flame, Zap, ShieldCheck, Trophy, ArrowRight, Lock, Search, HelpCircle, Star } from 'lucide-react';
import { useStudent } from './StudentContext';

export function StudentHero() {
  const {
    setIsGatePassModalOpen,
    setIsServiceModalOpen,
    copiedWifi,
    handleCopyWifi,
    userLevel,
    userXP,
    maxXP,
    streakDays,
    setActiveTab,
  } = useStudent();

  const xpPercent = Math.min(100, Math.round((userXP / maxXP) * 100));
  const remainingXP = maxXP - userXP;

  return (
    <div className="bg-white rounded-3xl border-2 border-black/10 p-6 sm:p-8 lg:p-10 shadow-[0_12px_40px_rgba(0,0,0,0.04)] relative overflow-hidden">
      {/* Subtle interior ambient glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#E5FE40]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/3 w-80 h-80 bg-[#F7A3D4]/10 rounded-full blur-3xl pointer-events-none" />

      {/* Main Grid: Left side Title/Actions, Right side 4 Stacked Candy Pills */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center relative z-10 mb-8">
        {/* Left Column (7 cols): Hero Typography & Interactive Buttons */}
        <div className="lg:col-span-7 space-y-5">
          {/* Top Pill Category Tag */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-slate-100 border border-black/10 text-slate-800 text-xs font-black tracking-widest uppercase">
            <span className="text-[#E5FE40] font-black text-sm">✦</span>
            <span>Resident Dashboard · Suite 204</span>
          </div>

          {/* Bold Grotesque Headline matching reference design */}
          <div className="space-y-1">
            <h1 className="font-sans text-3xl sm:text-4xl lg:text-5xl font-black text-black tracking-tight leading-[1.08]">
              One suite.
              <br />
              One <span className="inline-block bg-[#E5FE40] text-black px-2.5 py-0.5 rounded-xl border border-black/10 rotate-[-1deg]">streak.</span>
              <br />
              All green.
            </h1>
          </div>

          <p className="text-xs sm:text-sm text-slate-600 max-w-lg font-medium leading-relaxed">
            Deluxe Balcony Terrace · Bed A · Co-op Roommate: <span className="font-bold text-black">Zara Kapoor</span> (Synced 100%). Curfew shield locks at 22:00 PM. Clear dues and complete daily quests to earn Blossom Gems.
          </p>

          {/* Reference Image Style Candy Pill Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            {/* 1. Neon Yellow Primary CTA Button */}
            <button
              onClick={() => setIsGatePassModalOpen(true)}
              className="px-6 py-3.5 rounded-full bg-[#E5FE40] hover:bg-[#d8f032] text-black text-xs sm:text-sm font-black tracking-tight transition-all duration-200 border-2 border-black/15 shadow-[0_4px_14px_rgba(229,254,64,0.35)] active:scale-95 cursor-pointer flex items-center gap-2 group"
            >
              <KeyRound className="w-4 h-4 stroke-[2.5]" />
              <span>Fast Travel Pass</span>
              <span className="font-black text-sm group-hover:rotate-45 transition-transform">✦</span>
            </button>

            {/* 2. Candy Pink SOS Button */}
            <button
              onClick={() => setIsServiceModalOpen(true)}
              className="px-5 py-3.5 rounded-full bg-[#F7A3D4] hover:bg-[#efa0cf] text-black text-xs sm:text-sm font-black tracking-tight transition-all duration-200 border-2 border-black/15 shadow-sm active:scale-95 cursor-pointer flex items-center gap-2"
            >
              <Wrench className="w-4 h-4 stroke-[2.2]" />
              <span>Room SOS</span>
              <Lock className="w-3.5 h-3.5 stroke-[2.5]" />
            </button>

            {/* 3. Candy Sky Blue Wi-Fi Key Button */}
            <button
              onClick={handleCopyWifi}
              className="px-5 py-3.5 rounded-full bg-[#74C5FD] hover:bg-[#68bcf2] text-black text-xs sm:text-sm font-black tracking-tight transition-all duration-200 border-2 border-black/15 shadow-sm active:scale-95 cursor-pointer flex items-center gap-2"
            >
              {copiedWifi ? (
                <>
                  <Check className="w-4 h-4 text-black stroke-[3]" />
                  <span>5G Key Copied</span>
                </>
              ) : (
                <>
                  <Wifi className="w-4 h-4 stroke-[2.5]" />
                  <span>5G Wi-Fi Key</span>
                  <Search className="w-3.5 h-3.5 stroke-[2.5]" />
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right Column (5 cols): The 4 Stacked Candy Capsule Pills (Exact Reference Homage) */}
        <div className="lg:col-span-5 flex flex-col gap-3 py-2 sm:py-4 select-none">
          {/* Pill 1: Neon Lime Yellow (Tilted slightly counter-clockwise) */}
          <div
            onClick={() => setActiveTab('room')}
            className="transform -rotate-2 hover:rotate-0 hover:scale-[1.03] transition-all duration-200 cursor-pointer bg-[#E5FE40] border-2 border-black/20 rounded-full px-6 py-4 flex items-center justify-between shadow-[0_4px_16px_rgba(0,0,0,0.06)] group"
          >
            <div className="flex flex-col">
              <span className="text-[11px] font-black uppercase tracking-wider text-black/70">
                ചായ · Sanctuary
              </span>
              <span className="font-sans text-base sm:text-lg font-black text-black tracking-tight">
                Suite 204 Base
              </span>
            </div>
            <div className="w-10 h-10 rounded-full bg-black/10 flex items-center justify-center text-black font-black text-2xl group-hover:rotate-90 transition-transform">
              *
            </div>
          </div>

          {/* Pill 2: Vibrant Candy Green (Tilted slightly clockwise) */}
          <div
            onClick={() => setActiveTab('attendance')}
            className="transform rotate-1.5 hover:rotate-0 hover:scale-[1.03] transition-all duration-200 cursor-pointer bg-[#2CD776] border-2 border-black/20 rounded-full px-6 py-4 flex items-center justify-between shadow-[0_4px_16px_rgba(0,0,0,0.06)] group"
          >
            <div className="flex flex-col">
              <span className="text-[11px] font-black uppercase tracking-wider text-black/70">
                Curfew Active
              </span>
              <span className="font-sans text-base sm:text-lg font-black text-black tracking-tight">
                Know the curfew?
              </span>
            </div>
            <div className="w-10 h-10 rounded-full bg-black/10 flex items-center justify-center text-black font-black text-xl group-hover:scale-110 transition-transform">
              ?
            </div>
          </div>

          {/* Pill 3: Candy Bubblegum Pink (Tilted slightly counter-clockwise) */}
          <div
            onClick={() => setActiveTab('fees')}
            className="transform -rotate-1 hover:rotate-0 hover:scale-[1.03] transition-all duration-200 cursor-pointer bg-[#F7A3D4] border-2 border-black/20 rounded-full px-6 py-4 flex items-center justify-between shadow-[0_4px_16px_rgba(0,0,0,0.06)] group"
          >
            <div className="flex flex-col">
              <span className="text-[11px] font-black uppercase tracking-wider text-black/70">
                Treasury Settled
              </span>
              <span className="font-sans text-base sm:text-lg font-black text-black tracking-tight">
                Keep dues zero.
              </span>
            </div>
            <div className="w-10 h-10 rounded-full bg-black/10 flex items-center justify-center text-black group-hover:scale-110 transition-transform">
              <Lock className="w-5 h-5 stroke-[2.5]" />
            </div>
          </div>

          {/* Pill 4: Electric Sky Blue (Tilted slightly clockwise) */}
          <div
            onClick={() => setActiveTab('mess')}
            className="transform rotate-2 hover:rotate-0 hover:scale-[1.03] transition-all duration-200 cursor-pointer bg-[#74C5FD] border-2 border-black/20 rounded-full px-6 py-4 flex items-center justify-between shadow-[0_4px_16px_rgba(0,0,0,0.06)] group"
          >
            <div className="flex flex-col">
              <span className="text-[11px] font-black uppercase tracking-wider text-black/70">
                Dining Hall
              </span>
              <span className="font-sans text-base sm:text-lg font-black text-black tracking-tight">
                Find the feast.
              </span>
            </div>
            <div className="w-10 h-10 rounded-full bg-black/10 flex items-center justify-center text-black group-hover:scale-110 transition-transform">
              <Search className="w-5 h-5 stroke-[2.5]" />
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Standing XP Progress Bar */}
      <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 border-2 border-black/10 relative z-10">
        <div className="flex items-center justify-between text-xs font-black mb-2 flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <span className="text-black font-mono text-xs uppercase flex items-center gap-1.5 bg-[#E5FE40] border border-black/15 px-2.5 py-0.5 rounded-full font-black">
              <Zap className="w-3.5 h-3.5 fill-black text-black" />
              Level {userLevel} Resident
            </span>
            <span className="text-slate-400 hidden sm:inline">→</span>
            <span className="text-slate-600 hidden sm:inline font-bold">Next Milestone: Level {userLevel + 1} &quot;Grandmaster Resident&quot;</span>
          </div>
          <span className="text-black font-mono text-xs font-black">
            {userXP.toLocaleString()} / {maxXP.toLocaleString()} XP ({remainingXP} XP to upgrade)
          </span>
        </div>

        {/* Progress Track with Candy Multi-Color Gradient */}
        <div className="w-full h-3.5 bg-slate-200 rounded-full overflow-hidden p-0.5 border border-slate-300">
          <div
            className="h-full bg-gradient-to-r from-[#E5FE40] via-[#2CD776] via-[#74C5FD] to-[#F7A3D4] rounded-full transition-all duration-700 shadow-xs"
            style={{ width: `${xpPercent}%` }}
          />
        </div>
      </div>
    </div>
  );
}
