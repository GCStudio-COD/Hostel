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
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#EEDDE3] px-2 pt-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))]"
    >
      <div className="flex items-center justify-around max-w-md mx-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              onClick={() => handleSelect(item.id)}
              className="flex flex-col items-center justify-center py-1 px-2 rounded-xl transition-colors duration-150 active:scale-95 cursor-pointer select-none min-w-[48px]"
            >
              <div
                className={`w-8 h-7 rounded-lg flex items-center justify-center transition-colors ${
                  isActive
                    ? 'bg-[#FDF2F5] text-[#881844]'
                    : 'bg-transparent text-[#7A6670] hover:text-[#1E141A]'
                }`}
              >
                <Icon className={`w-[18px] h-[18px] ${isActive ? 'stroke-[2.3]' : 'stroke-[1.8]'}`} />
              </div>

              <span
                className={`text-[10px] tracking-tight mt-0.5 ${
                  isActive ? 'font-bold text-[#881844]' : 'font-medium text-[#7A6670]'
                }`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
