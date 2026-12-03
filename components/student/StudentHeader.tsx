'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Flame, Gem, LogOut, Zap } from 'lucide-react';
import { useStudent } from './StudentContext';
import { StudentNotificationCenter } from './StudentNotificationCenter';

export function StudentHeader() {
  const { actionSuccessMessage, userLevel, streakDays, blossomGems, userXP, maxXP } = useStudent();
  const xpPercent = Math.min(100, Math.round((userXP / maxXP) * 100));

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-xl border-b border-slate-200/90 shadow-[0_4px_20px_rgba(0,0,0,0.03)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 sm:py-3 flex items-center justify-between">
          {/* Left: Brand Logo & Gamified Level Badge */}
          <div className="flex items-center gap-3 sm:gap-5">
            <Link
              href="/student"
              className="flex items-center gap-3 group select-none no-underline cursor-pointer"
            >
              <div className="relative w-10 h-10 rounded-2xl overflow-hidden bg-white p-1 flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform duration-200 border-2 border-black/10">
                <Image
                  src="/logo.png"
                  alt="Saltmere Logo"
                  width={40}
                  height={40}
                  className="w-full h-full object-contain"
                  priority
                />
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-2">
                  <span className="font-sans text-xl sm:text-2xl font-black tracking-tight text-black leading-none">
                    Saltmere
                  </span>
                  {/* Reference Image Style Candy Lime Level Badge */}
                  <span className="text-[11px] font-black uppercase tracking-wider text-black bg-[#E5FE40] border border-black/15 px-2.5 py-0.5 rounded-full shadow-2xs">
                    LVL {userLevel}
                  </span>
                </div>
                <span className="text-[10px] uppercase tracking-widest font-bold text-slate-500 flex items-center gap-1 mt-0.5">
                  Resident Portal Dashboard
                </span>
              </div>
            </Link>

            {/* Quick XP Mini Bar (Desktop only) */}
            <div className="hidden lg:flex flex-col gap-1 w-36 xl:w-44 pl-4 border-l border-slate-200">
              <div className="flex items-center justify-between text-[10px] font-bold">
                <span className="text-slate-700 flex items-center gap-1 font-semibold">
                  <Zap className="w-3 h-3 text-black fill-black" />
                  Standing XP
                </span>
                <span className="text-black font-mono font-extrabold">{xpPercent}%</span>
              </div>
              <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden border border-slate-200 p-0.5">
                <div
                  className="h-full bg-gradient-to-r from-[#E5FE40] via-[#2CD776] to-[#74C5FD] rounded-full transition-all duration-500 shadow-xs"
                  style={{ width: `${xpPercent}%` }}
                />
              </div>
            </div>
          </div>

          {/* Right Controls: Candy Currency Badges, Notifications & Profile */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Curfew Streak Candy Pink Pill */}
            <div
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#F7A3D4] border border-black/15 text-black text-xs font-black shadow-2xs select-none hover:scale-105 transition-transform cursor-default"
              title="Daily Safe Curfew Streak"
            >
              <Flame className="w-3.5 h-3.5 text-black fill-black" />
              <span>{streakDays} <span className="hidden sm:inline">Days</span></span>
            </div>

            {/* Blossom Gems Candy Sky Blue Pill */}
            <div
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#74C5FD] border border-black/15 text-black text-xs font-black shadow-2xs select-none hover:scale-105 transition-transform cursor-default"
              title="Blossom Gems (Quest Currency)"
            >
              <Gem className="w-3.5 h-3.5 text-black fill-black" />
              <span>{blossomGems}</span>
            </div>

            {/* Resident Notification Center */}
            <StudentNotificationCenter />

            {/* Player Mini Card */}
            <div className="flex items-center gap-2.5 pl-2 sm:pl-3 border-l border-slate-200">
              <div className="relative">
                <div className="w-9 h-9 rounded-2xl bg-black text-[#E5FE40] font-black flex items-center justify-center text-xs sm:text-sm shadow-sm border border-black/20">
                  MS
                </div>
                <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-[#2CD776] border-2 border-white" />
              </div>
              <div className="text-left leading-tight hidden md:block">
                <p className="text-xs font-extrabold text-black flex items-center gap-1">
                  Maya Sharma
                </p>
                <p className="text-[10px] font-semibold text-slate-500">Suite 204 · Bed A</p>
              </div>
            </div>

            {/* Logout button */}
            <Link
              href="/login"
              onClick={() => {
                if (typeof window !== 'undefined') {
                  localStorage.removeItem('saltmere_auth_token');
                }
              }}
              title="Sign Out of Resident Portal"
              aria-label="Sign Out"
              className="p-2 rounded-xl bg-slate-100 hover:bg-rose-50 text-slate-700 hover:text-rose-600 transition-colors duration-200 active:scale-95 cursor-pointer border border-slate-200"
            >
              <LogOut className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </header>

      {/* Floating Action Success Toast Notification */}
      {actionSuccessMessage && (
        <div className="fixed top-18 right-6 z-50 animate-bounce">
          <div className="bg-black text-[#E5FE40] px-5 py-3 rounded-2xl shadow-xl flex items-center gap-2.5 text-xs font-black border-2 border-[#E5FE40]">
            <span className="w-2 h-2 rounded-full bg-[#E5FE40] animate-ping" />
            <span>{actionSuccessMessage}</span>
          </div>
        </div>
      )}
    </>
  );
}
