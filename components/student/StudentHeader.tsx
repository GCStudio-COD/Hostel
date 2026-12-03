'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Flame, Gem, LogOut, Zap } from 'lucide-react';
import { useStudent, TabType } from './StudentContext';
import { StudentNotificationCenter } from './StudentNotificationCenter';

const desktopNavTabs: Array<{ id: TabType; label: string }> = [
  { id: 'overview', label: 'Overview' },
  { id: 'room', label: 'Room' },
  { id: 'attendance', label: 'Gate' },
  { id: 'mess', label: 'Dining' },
  { id: 'fees', label: 'Fees' },
  { id: 'maintenance', label: 'Fixes' },
  { id: 'notices', label: 'Notices' },
];

export function StudentHeader() {
  const {
    activeTab,
    setActiveTab,
    actionSuccessMessage,
    userLevel,
    streakDays,
    blossomGems,
    userXP,
  } = useStudent();

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#EEDDE3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
          {/* Left: Brand Logo (Desktop) / Resident Compact Identity (Mobile) */}
          <div className="flex items-center gap-3 min-w-0">
            <Link
              href="/student"
              onClick={() => setActiveTab('overview')}
              className="flex items-center gap-2.5 group select-none no-underline cursor-pointer"
            >
              {/* Desktop burgundy logo mark */}
              <div className="hidden sm:flex relative w-9 h-9 rounded-xl overflow-hidden bg-[#881844] p-1.5 items-center justify-center shadow-2xs group-hover:bg-[#6E1236] transition-colors">
                <Image
                  src="/logo.png"
                  alt="Saltmere Logo"
                  width={36}
                  height={36}
                  className="w-full h-full object-contain brightness-0 invert"
                  priority
                />
              </div>

              {/* Mobile circular avatar */}
              <div className="sm:hidden relative shrink-0">
                <div className="w-9 h-9 rounded-full bg-[#881844] text-white font-bold flex items-center justify-center text-xs shadow-2xs">
                  MS
                </div>
                <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-[#1D7A47] border-2 border-white" />
              </div>

              <div className="flex flex-col min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-sans text-base sm:text-lg font-bold tracking-tight text-[#1E141A] leading-tight truncate">
                    Saltmere
                  </span>
                  <span className="hidden sm:inline-flex text-[10px] font-mono font-bold uppercase tracking-wider text-[#881844] bg-[#FDF2F5] border border-[#EEDDE3] px-2 py-0.5 rounded-full">
                    LVL {userLevel}
                  </span>
                </div>
                <span className="text-[11px] font-medium text-[#6E5A63] leading-tight truncate">
                  <span className="sm:hidden font-mono">Suite 204 · Bed A</span>
                  <span className="hidden sm:inline">Resident portal</span>
                </span>
              </div>
            </Link>
          </div>

          {/* Center: Desktop Pill Navigation Bar */}
          <nav
            aria-label="Primary Resident Navigation"
            className="hidden xl:flex items-center gap-1 p-1 rounded-full bg-white border border-[#EEDDE3]"
          >
            {desktopNavTabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-150 cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'bg-[#881844] text-white shadow-2xs'
                      : 'text-[#5A444E] hover:text-[#1E141A] hover:bg-[#FDF2F5]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </nav>

          {/* Right Controls: Streak Pill, XP/Gems Pill, Notifications, Profile & Sign Out */}
          <div className="flex items-center gap-2">
            {/* Curfew Streak Warm Amber Pill */}
            <div
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FDF3E3] border border-[#F6DFB8] text-[#9A5B13] text-xs font-semibold font-mono select-none"
              title="Daily Safe Curfew Streak"
            >
              <Flame className="w-3.5 h-3.5 text-[#C26A14] fill-[#C26A14]" />
              <span>{streakDays}d</span>
            </div>

            {/* Standing XP Soft Violet Pill */}
            <div
              className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#EFE9FD] border border-[#DFD4FA] text-[#5B3FD3] text-xs font-semibold font-mono select-none"
              title="Standing XP"
            >
              <Zap className="w-3.5 h-3.5 text-[#6857B8] fill-[#6857B8]" />
              <span>{userXP.toLocaleString()} XP</span>
            </div>

            {/* Blossom Gems Soft Rose Pill */}
            <div
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FDF2F5] border border-[#EEDDE3] text-[#881844] text-xs font-semibold font-mono select-none"
              title="Blossom Gems (Quest Currency)"
            >
              <Gem className="w-3.5 h-3.5 text-[#881844]" />
              <span>{blossomGems}</span>
            </div>

            {/* Resident Notification Center */}
            <StudentNotificationCenter />

            {/* Profile Pill (Desktop/Tablet) */}
            <div className="hidden sm:flex items-center gap-2.5 pl-1.5 pr-3 py-1 rounded-full bg-white border border-[#EEDDE3]">
              <div className="relative">
                <div className="w-7 h-7 rounded-full bg-[#881844] text-white font-bold flex items-center justify-center text-[11px]">
                  MS
                </div>
                <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-[#1D7A47] border-2 border-white" />
              </div>
              <div className="text-left leading-tight hidden md:block">
                <p className="text-xs font-semibold text-[#1E141A]">Maya Sharma</p>
                <p className="text-[10px] font-mono text-[#6E5A63]">Suite 204 · Bed A</p>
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
              className="w-9 h-9 rounded-full bg-white hover:bg-[#FDF2F5] text-[#6E5A63] hover:text-[#881844] transition-colors duration-150 active:scale-95 cursor-pointer border border-[#EEDDE3] flex items-center justify-center"
            >
              <LogOut className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </header>

      {/* Floating Action Success Toast Notification */}
      {actionSuccessMessage && (
        <div className="fixed top-20 right-4 sm:right-6 z-50 animate-fadeIn">
          <div className="bg-[#881844] text-white px-4 py-3 rounded-2xl shadow-lg flex items-center gap-2.5 text-xs font-semibold border border-[#A8275A] max-w-sm">
            <span className="w-2 h-2 rounded-full bg-[#E5F7EC] shrink-0 animate-pulse" />
            <span>{actionSuccessMessage}</span>
          </div>
        </div>
      )}
    </>
  );
}
