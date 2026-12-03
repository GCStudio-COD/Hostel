'use client';

import React from 'react';
import { Target, Home, CreditCard, Calendar, Wrench, Utensils, Bell } from 'lucide-react';
import { useStudent, TabType } from './StudentContext';
import { OverviewTab } from './tabs/OverviewTab';
import { RoomTab } from './tabs/RoomTab';
import { FeesTab } from './tabs/FeesTab';
import { AttendanceTab } from './tabs/AttendanceTab';
import { MaintenanceTab } from './tabs/MaintenanceTab';
import { MessTab } from './tabs/MessTab';
import { NoticesTab } from './tabs/NoticesTab';

export function StudentTabsSection() {
  const { activeTab, setActiveTab } = useStudent();

  const tabs = [
    { id: 'overview', label: 'Overview & Quests', icon: Target },
    { id: 'room', label: 'Room & Amenities', icon: Home },
    { id: 'fees', label: 'Dues & Receipts', icon: CreditCard },
    { id: 'attendance', label: 'Gate & Curfew', icon: Calendar },
    { id: 'maintenance', label: 'Repairs & SOS', icon: Wrench },
    { id: 'mess', label: 'Dining Hall', icon: Utensils },
    { id: 'notices', label: 'Notices & Bulletins', icon: Bell },
  ] as const;

  return (
    <div className="space-y-5">
      {/* Segmented Rose Pill Tabs Strip (visible on <xl; xl+ uses the centered header pill nav) */}
      <div
        className={`${
          activeTab !== 'overview' ? 'hidden sm:flex xl:hidden' : 'flex xl:hidden'
        } items-center gap-1.5 overflow-x-auto p-1.5 rounded-full bg-white border border-[#EEDDE3] shadow-[0_1px_3px_rgba(136,24,68,0.04)] scrollbar-none select-none`}
      >
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as TabType)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold transition-all duration-150 whitespace-nowrap active:scale-95 cursor-pointer shrink-0 ${
                isActive
                  ? 'bg-[#881844] text-white shadow-2xs'
                  : 'bg-transparent text-[#5A444E] hover:text-[#1E141A] hover:bg-[#FDF2F5]'
              }`}
            >
              <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-[#8B7580]'}`} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Render Active Tab Panel with Smooth Fade */}
      <div className="animate-fadeIn">
        {activeTab === 'overview' && <OverviewTab />}
        {activeTab === 'room' && <RoomTab />}
        {activeTab === 'fees' && <FeesTab />}
        {activeTab === 'attendance' && <AttendanceTab />}
        {activeTab === 'maintenance' && <MaintenanceTab />}
        {activeTab === 'mess' && <MessTab />}
        {activeTab === 'notices' && <NoticesTab />}
      </div>
    </div>
  );
}
