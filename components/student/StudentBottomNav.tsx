'use client';

import React from 'react';
import { Target, Home, Wrench, CreditCard, Utensils, Calendar } from 'lucide-react';
import { useStudent, TabType } from './StudentContext';

export function StudentBottomNav() {
  const { activeTab, setActiveTab } = useStudent();

  const navItems: Array<{
    id: TabType;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }> = [
    { id: 'overview', label: 'Quests', icon: Target },
    { id: 'room', label: 'Room', icon: Home },
    { id: 'attendance', label: 'Gate', icon: Calendar },
    { id: 'maintenance', label: 'Fixes', icon: Wrench },
    { id: 'fees', label: 'Fees', icon: CreditCard },
    { id: 'mess', label: 'Dining', icon: Utensils },
  ];

  const handleSelect = (tabId: TabType) => {
    setActiveTab(tabId);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <nav
      aria-label="Mobile Resident Navigation"
      className="md:hidden fixed bottom-3 left-4 right-4 z-40 bg-white/95 backdrop-blur-2xl border-2 border-black/10 shadow-[0_8px_30px_rgba(0,0,0,0.12)] rounded-full px-2 py-1.5"
    >
      <div className="flex items-center justify-around max-w-md mx-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              onClick={() => handleSelect(item.id)}
              className="flex flex-col items-center justify-center py-1 px-2.5 rounded-full transition-all duration-200 active:scale-90 cursor-pointer select-none"
            >
              <div
                className={`w-9 h-8 rounded-full flex items-center justify-center transition-all ${
                  isActive
                    ? 'bg-black text-[#E5FE40] shadow-sm scale-105'
                    : 'bg-transparent text-slate-500 hover:text-black'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'stroke-[2.5]' : 'stroke-[1.8]'}`} />
              </div>

              <span className={`text-[10px] tracking-tight mt-0.5 ${isActive ? 'font-black text-black' : 'font-semibold text-slate-500'}`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
