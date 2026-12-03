import React from 'react';
import type { Metadata } from 'next';
import { StudentProvider } from '../../components/student/StudentContext';
import { StudentHeader } from '../../components/student/StudentHeader';
import { StudentMainLayout } from '../../components/student/StudentMainLayout';
import { StudentModals } from '../../components/student/StudentModals';
import { StudentBottomNav } from '../../components/student/StudentBottomNav';

export const metadata: Metadata = {
  title: 'Resident Portal | Saltmere Student Dashboard',
  description: 'Gamified resident student portal dashboard featuring room management, gate passes, dues, maintenance, and dining.',
};

export default function StudentPage() {
  return (
    <div className="min-h-screen bg-[#FAFAFA] text-black flex flex-col selection:bg-[#E5FE40] selection:text-black relative overflow-x-hidden font-sans antialiased">
      {/* Playful White Background with Micro-Dot Pattern & Soft Candy Ambient Highlights */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        {/* Crisp clean white base */}
        <div className="absolute inset-0 bg-[#FAFAFA]" />
        
        {/* Subtle playful micro-dot grid */}
        <div
          className="absolute inset-0 opacity-[0.4]"
          style={{
            backgroundImage: `radial-gradient(#D4D4D8 1.2px, transparent 1.2px)`,
            backgroundSize: '24px 24px',
          }}
        />

        {/* Soft Candy Glow Accents */}
        {/* Top-left Candy Lime / Yellow Glow */}
        <div className="absolute -top-32 -left-32 w-[34rem] h-[34rem] rounded-full bg-[#E5FE40]/20 blur-3xl" />
        
        {/* Top-right Candy Pink Glow */}
        <div className="absolute top-10 -right-32 w-[32rem] h-[32rem] rounded-full bg-[#F7A3D4]/25 blur-3xl" />
        
        {/* Mid-screen Candy Sky Blue Glow */}
        <div className="absolute top-1/2 -left-20 w-[28rem] h-[28rem] rounded-full bg-[#74C5FD]/20 blur-3xl" />
        
        {/* Bottom-right Candy Green Glow */}
        <div className="absolute -bottom-24 -right-24 w-[34rem] h-[34rem] rounded-full bg-[#2CD776]/20 blur-3xl" />
      </div>

      <StudentProvider>
        {/* 1. Frosted Glass Dashboard Header with Candy Badges */}
        <StudentHeader />

        {/* 2. Main Dashboard Layout (Hero with 4 Stacked Candy Pills, KPIs, Tabs) */}
        <StudentMainLayout />

        {/* 3. Action Modals */}
        <StudentModals />

        {/* 4. Mobile Floating Capsule Dock */}
        <StudentBottomNav />
      </StudentProvider>
    </div>
  );
}
