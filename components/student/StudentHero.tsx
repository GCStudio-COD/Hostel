'use client';

import React from 'react';
import {
  KeyRound,
  Wrench,
  Wifi,
  Check,
  Trophy,
  Home,
  ShieldCheck,
  CreditCard,
  Utensils,
} from 'lucide-react';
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
  const remainingXP = Math.max(0, maxXP - userXP);

  return (
    <div className="space-y-5">
      {/* Top Greeting Header Row (matches desktop & mobile mockups) */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#881844]">
            LEVEL {userLevel} &middot; RESIDENT DASHBOARD &middot; SUITE 204
          </p>
          <h1 className="font-sans text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-[#1E141A] tracking-tight leading-tight">
            One suite. One streak. All green.
          </h1>
          <p className="text-xs sm:text-sm text-[#6E5A63] max-w-2xl leading-relaxed">
            Deluxe Balcony Terrace &middot; Bed A &middot; Co-op Roommate:{' '}
            <span className="font-semibold text-[#1E141A]">Zara Kapoor</span> (Synced 100%).
            Curfew shield locks at 22:00 PM. Clear dues and complete daily quests to earn Blossom
            Gems.
          </p>
        </div>

        {/* Clean Action Buttons (Outline Secondary + Solid Burgundy Primary) */}
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            onClick={() => setIsServiceModalOpen(true)}
            className="px-4 py-2.5 rounded-xl bg-white hover:bg-[#FDF2F5] text-[#1E141A] text-xs sm:text-[13px] font-semibold transition-colors border border-[#E6CFD7] shadow-[0_1px_2px_rgba(136,24,68,0.04)] active:scale-98 cursor-pointer inline-flex items-center gap-2"
          >
            <Wrench className="w-3.5 h-3.5 text-[#881844]" />
            <span>Room SOS</span>
          </button>

          <button
            onClick={handleCopyWifi}
            className="px-4 py-2.5 rounded-xl bg-white hover:bg-[#FDF2F5] text-[#1E141A] text-xs sm:text-[13px] font-semibold transition-colors border border-[#E6CFD7] shadow-[0_1px_2px_rgba(136,24,68,0.04)] active:scale-98 cursor-pointer inline-flex items-center gap-2"
          >
            {copiedWifi ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#1D7A47]" />
                <span>5G Key Copied</span>
              </>
            ) : (
              <>
                <Wifi className="w-3.5 h-3.5 text-[#881844]" />
                <span>5G Wi-Fi Key</span>
              </>
            )}
          </button>

          <button
            onClick={() => setIsGatePassModalOpen(true)}
            className="px-4 py-2.5 rounded-xl bg-[#881844] hover:bg-[#6E1236] text-white text-xs sm:text-[13px] font-semibold transition-colors shadow-[0_2px_8px_rgba(136,24,68,0.22)] active:scale-98 cursor-pointer inline-flex items-center gap-2"
          >
            <KeyRound className="w-3.5 h-3.5" />
            <span>Fast Travel Pass</span>
          </button>
        </div>
      </div>

      {/* Deep Burgundy Resident Progress Card (signature hero card from desktop mockup) */}
      <div className="rounded-[22px] bg-gradient-to-br from-[#8E1A48] via-[#801640] to-[#6B1034] text-white p-5 sm:p-6 shadow-[0_8px_24px_rgba(136,24,68,0.16)] relative overflow-hidden">
        {/* Subtle top-right ambient sheen */}
        <div className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-white/10 blur-3xl" />

        <div className="relative z-10 space-y-5">
          {/* Header Row */}
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
            <div>
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-white/75">
                RESIDENT PROGRESS
              </p>
              <h2 className="text-lg sm:text-xl font-bold tracking-tight mt-0.5">
                Level {userLevel} Resident &middot; Suite 204
              </h2>
              <p className="text-xs text-white/80 mt-0.5">
                Next Milestone: Level {userLevel + 1} &ldquo;Grandmaster Resident&rdquo; ({remainingXP}{' '}
                XP to upgrade)
              </p>
            </div>

            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#6857B8] text-white text-xs font-semibold shadow-xs self-start">
              <Trophy className="w-3.5 h-3.5" />
              <span>{streakDays}d Curfew Streak</span>
            </div>
          </div>

          {/* Crisp White XP Progress Bar */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="font-semibold text-white/95">
                {userXP.toLocaleString()} / {maxXP.toLocaleString()} XP
              </span>
              <span className="font-bold text-white">{xpPercent}%</span>
            </div>
            <div className="w-full h-2.5 bg-white/25 rounded-full overflow-hidden">
              <div
                className="h-full bg-white rounded-full transition-all duration-700"
                style={{ width: `${xpPercent}%` }}
              />
            </div>
          </div>

          {/* 4 Quick Jump Pill Cards (preserving all 4 existing shortcuts cleanly) */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
            <button
              type="button"
              onClick={() => setActiveTab('room')}
              className="text-left px-3.5 py-2.5 rounded-xl bg-white/14 hover:bg-white/22 border border-white/15 transition-colors cursor-pointer flex items-center gap-2.5"
            >
              <div className="w-8 h-8 rounded-lg bg-white/15 flex items-center justify-center shrink-0">
                <Home className="w-4 h-4 text-white" />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] font-mono uppercase tracking-wider text-white/75 truncate">
                  Sanctuary
                </p>
                <p className="text-xs font-semibold text-white truncate">Suite 204 Base</p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('attendance')}
              className="text-left px-3.5 py-2.5 rounded-xl bg-white/14 hover:bg-white/22 border border-white/15 transition-colors cursor-pointer flex items-center gap-2.5"
            >
              <div className="w-8 h-8 rounded-lg bg-white/15 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-4 h-4 text-white" />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] font-mono uppercase tracking-wider text-white/75 truncate">
                  Curfew Active
                </p>
                <p className="text-xs font-semibold text-white truncate">Know the curfew?</p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('fees')}
              className="text-left px-3.5 py-2.5 rounded-xl bg-white/14 hover:bg-white/22 border border-white/15 transition-colors cursor-pointer flex items-center gap-2.5"
            >
              <div className="w-8 h-8 rounded-lg bg-white/15 flex items-center justify-center shrink-0">
                <CreditCard className="w-4 h-4 text-white" />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] font-mono uppercase tracking-wider text-white/75 truncate">
                  Treasury Settled
                </p>
                <p className="text-xs font-semibold text-white truncate">Keep dues zero.</p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('mess')}
              className="text-left px-3.5 py-2.5 rounded-xl bg-white/14 hover:bg-white/22 border border-white/15 transition-colors cursor-pointer flex items-center gap-2.5"
            >
              <div className="w-8 h-8 rounded-lg bg-white/15 flex items-center justify-center shrink-0">
                <Utensils className="w-4 h-4 text-white" />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] font-mono uppercase tracking-wider text-white/75 truncate">
                  Dining Hall
                </p>
                <p className="text-xs font-semibold text-white truncate">Find the feast.</p>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
