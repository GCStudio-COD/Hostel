import React from 'react';
import type { Metadata } from 'next';
import { StudentProvider } from '../../components/student/StudentContext';
import { StudentHeader } from '../../components/student/StudentHeader';
import { StudentMainLayout } from '../../components/student/StudentMainLayout';
import { StudentModals } from '../../components/student/StudentModals';
import { StudentBottomNav } from '../../components/student/StudentBottomNav';

export const metadata: Metadata = {
  title: 'Resident Portal | Saltmere Student Dashboard',
  description:
    'Gamified resident student portal dashboard featuring room management, gate passes, dues, maintenance, and dining.',
};

export default function StudentPage() {
  return (
    <div className="min-h-screen bg-[#FAF5F7] text-[#1E141A] flex flex-col selection:bg-[#881844] selection:text-white relative overflow-x-hidden font-sans antialiased">
      <StudentProvider>
        {/* 1. Clean Top Navigation Bar (Desktop Pill Nav + Mobile Compact Header) */}
        <StudentHeader />

        {/* 2. Main Dashboard Layout (Burgundy Progress Hero, KPIs, Tab Panels) */}
        <StudentMainLayout />

        {/* 3. Action Modals */}
        <StudentModals />

        {/* 4. Mobile Clean Bottom Tab Bar */}
        <StudentBottomNav />
      </StudentProvider>
    </div>
  );
}
