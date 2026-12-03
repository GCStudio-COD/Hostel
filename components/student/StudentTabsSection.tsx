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
    <div className="space-y-6">
      {/* Segmented Candy Capsule Navigation Tabs Strip */}
      <div className={`-mx-3 px-3 sm:mx-0 sm:px-0 ${activeTab !== 'overview' ? 'hidden sm:flex' : 'flex'} items-center gap-2 overflow-x-auto p-2 rounded-full bg-white border-2 border-black/10 shadow-[0_4px_16px_rgba(0,0,0,0.03)] scrollbar-none select-none`}>
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as TabType)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-black tracking-tight transition-all duration-200 whitespace-nowrap active:scale-95 cursor-pointer shrink-0 border-2 ${
                isActive
                  ? 'bg-black text-[#E5FE40] border-black shadow-sm'
                  : 'bg-transparent text-slate-700 hover:text-black hover:bg-slate-100 border-transparent font-bold'
              }`}
            >
              <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-[#E5FE40] stroke-[2.5]' : 'text-slate-500 stroke-[2]'}`} />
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
