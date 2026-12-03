'use client';

import React from 'react';
import { ArrowLeft, Target, Home, Calendar, Wrench, CreditCard, Utensils, Bell } from 'lucide-react';
import { useStudent, TabType } from './StudentContext';
import { StudentHero } from './StudentHero';
import { StudentKpiGrid } from './StudentKpiGrid';
import { StudentTabsSection } from './StudentTabsSection';

const tabMeta: Record<TabType, { label: string; icon: React.ComponentType<{ className?: string }> }> = {
  overview: { label: 'Overview & Quests', icon: Target },
  room: { label: 'Room & Amenities', icon: Home },
  attendance: { label: 'Gate & Curfew', icon: Calendar },
  maintenance: { label: 'Repairs & SOS', icon: Wrench },
  fees: { label: 'Dues & Receipts', icon: CreditCard },
  mess: { label: 'Dining Hall', icon: Utensils },
  notices: { label: 'Notices & Bulletins', icon: Bell },
};

export function StudentMainLayout() {
  const { activeTab, setActiveTab } = useStudent();
  const currentTab = tabMeta[activeTab] || tabMeta.overview;
  const TabIcon = currentTab.icon;

  return (
    <main className="flex-1 py-4 sm:py-8 pb-28 sm:pb-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5 sm:space-y-6">
        {/* On mobile: Hide Hero Banner & KPI Grid when viewing a dedicated sub-tab */}
        <div className={activeTab === 'overview' ? 'block' : 'hidden sm:block'}>
          <StudentHero />
        </div>

        <div className={activeTab === 'overview' ? 'block' : 'hidden sm:block'}>
          <StudentKpiGrid />
        </div>

        {/* Mobile Dedicated Frosted Glass Tab Header */}
        {activeTab !== 'overview' && (
          <div className="sm:hidden flex items-center justify-between bg-white/80 backdrop-blur-xl rounded-2xl px-4 py-3 border border-white/80 shadow-sm animate-fadeIn">
            <button
              onClick={() => {
                setActiveTab('overview');
                if (typeof window !== 'undefined') {
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }
              }}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-700 py-1.5 px-3 rounded-xl bg-indigo-50/80 border border-indigo-200/60 active:scale-95 transition-all cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5 stroke-[2.5]" />
              <span>Back to Overview</span>
            </button>
            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800 bg-slate-100/80 px-3.5 py-1.5 rounded-full border border-slate-200/60">
              <TabIcon className="w-3.5 h-3.5 text-indigo-600" />
              <span>{currentTab.label}</span>
            </div>
          </div>
        )}

        {/* Section C: Tab Navigation & Tab Panels */}
        <StudentTabsSection />
      </div>
    </main>
  );
}
