'use client';

import React from 'react';
import { Sparkles } from 'lucide-react';

export function NoticesTab() {
  return (
    <div className="space-y-6">
      <div className="bg-white rounded-[22px] border border-[#EEDDE3] p-5 sm:p-7 shadow-[0_1px_3px_rgba(136,24,68,0.04)]">
        <div className="mb-6 pb-5 border-b border-[#F4E8EC]">
          <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#881844] bg-[#FDF2F5] border border-[#EEDDE3] px-3 py-1 rounded-full inline-flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            Warden Council &amp; Circulars
          </span>
          <h2 className="font-sans text-xl sm:text-2xl text-[#1E141A] font-bold mt-2">
            Resident Bulletins &amp; Announcements
          </h2>
          <p className="text-xs sm:text-sm text-[#6E5A63] mt-1">
            Important notices on curfew extensions, weekend co-op events, rooftop yoga sessions
            &amp; maintenance.
          </p>
        </div>

        <div className="space-y-3.5">
          {[
            {
              title: 'Galentine Karaoke & Social Evening in the Lounge',
              date: '22 Oct 2026 · Events Committee',
              category: 'SOCIAL EVENT (+150 XP)',
              badgeColor: 'bg-white text-[#881844] border-[#EEDDE3]',
              body: 'Join the community this Friday at 20:00 in the 2nd Floor Residents Lounge for Galentine Karaoke, DIY mocktails, warm brownie sundaes & screening of Mamma Mia! Wear your favorite loungewear.',
            },
            {
              title: 'Annual North Shore Fest: Night Curfew Extended to 23:45',
              date: "20 Oct 2026 · Chief Warden Priya Ma'am",
              category: 'CURFEW NOTICE',
              badgeColor: 'bg-[#EFE9FD] text-[#5B3FD3] border-[#DFD4FA]',
              body: 'On account of the North Shore University Festival, the residence gate curfew is extended from 22:00 to 23:45 for all registered residents on 25th, 26th and 27th October. Night security cab escort will be active at the gate.',
            },
            {
              title: 'Sunrise Rooftop Yoga & Sound Bath Sessions',
              date: '17 Oct 2026 · Sports & Wellness Desk',
              category: 'WELLNESS BUFF',
              badgeColor: 'bg-[#E5F7EC] text-[#1D7A47] border-[#C5EBD4]',
              body: 'Free weekend Pilates and mindfulness breathwork sessions starting this Saturday at 06:45 AM on the Blossom Rooftop Garden. Yoga mats and infused detox waters provided.',
            },
            {
              title: 'Scheduled Fiber Backbone Maintenance (Sunday 02:00 - 03:30 AM)',
              date: '15 Oct 2026 · IT & Systems Desk',
              category: 'SYSTEM UPDATE',
              badgeColor: 'bg-[#FDF3E3] text-[#9A5B13] border-[#F6DFB8]',
              body: 'Routine switch latency optimization for North Shore Pavilion rooms 201-215. Brief 15-minute maintenance reboot. Mobile 5G backup routers available at reception if needed.',
            },
          ].map((notice, idx) => (
            <div key={idx} className="p-5 rounded-2xl bg-[#FDF2F5] border border-[#F3E2E8]">
              <div className="flex items-center gap-2.5 mb-2 flex-wrap">
                <span
                  className={`text-[10px] font-mono font-semibold tracking-wider uppercase px-3 py-0.5 rounded-full border ${notice.badgeColor}`}
                >
                  {notice.category}
                </span>
                <span className="text-xs text-[#8B7580] font-mono">{notice.date}</span>
              </div>
              <h3 className="font-sans text-base sm:text-lg text-[#1E141A] font-bold mb-1.5">
                {notice.title}
              </h3>
              <p className="text-xs text-[#6E5A63] leading-relaxed">{notice.body}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
