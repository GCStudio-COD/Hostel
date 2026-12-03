'use client';

import React from 'react';
import { Bell, Sparkles, Trophy, Calendar, Users, Moon } from 'lucide-react';

export function NoticesTab() {
  return (
    <div className="space-y-6">
      <div className="bg-white/80 backdrop-blur-xl rounded-3xl border border-white/80 p-6 sm:p-8 md:p-10 shadow-[0_8px_30px_rgba(31,38,135,0.05)]">
        <div className="mb-6 pb-6 border-b border-slate-100">
          <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-700 bg-indigo-50 border border-indigo-200/70 px-3 py-1 rounded-full inline-flex items-center gap-1.5 shadow-2xs">
            <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
            Warden Council &amp; Circulars
          </span>
          <h2 className="font-sans text-2xl sm:text-3xl text-slate-900 font-extrabold mt-2">
            Resident Bulletins &amp; Announcements
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-1 font-medium">
            Important notices on curfew extensions, weekend co-op events, rooftop yoga sessions &amp; maintenance.
          </p>
        </div>

        <div className="space-y-4">
          {[
            {
              title: 'Galentine Karaoke & Social Evening in the Lounge',
              date: '22 Oct 2026 · Events Committee',
              category: 'SOCIAL EVENT (+150 XP)',
              badgeColor: 'bg-pink-50 text-pink-700 border-pink-200',
              body: 'Join the community this Friday at 20:00 in the 2nd Floor Residents Lounge for Galentine Karaoke, DIY mocktails, warm brownie sundaes & screening of Mamma Mia! Wear your favorite loungewear.',
            },
            {
              title: 'Annual North Shore Fest: Night Curfew Extended to 23:45',
              date: '20 Oct 2026 · Chief Warden Priya Ma\'am',
              category: 'CURFEW NOTICE',
              badgeColor: 'bg-purple-50 text-purple-700 border-purple-200',
              body: 'On account of the North Shore University Festival, the residence gate curfew is extended from 22:00 to 23:45 for all registered residents on 25th, 26th and 27th October. Night security cab escort will be active at the gate.',
            },
            {
              title: 'Sunrise Rooftop Yoga & Sound Bath Sessions',
              date: '17 Oct 2026 · Sports & Wellness Desk',
              category: 'WELLNESS BUFF',
              badgeColor: 'bg-emerald-50 text-emerald-700 border-emerald-200',
              body: 'Free weekend Pilates and mindfulness breathwork sessions starting this Saturday at 06:45 AM on the Blossom Rooftop Garden. Yoga mats and infused detox waters provided.',
            },
            {
              title: 'Scheduled Fiber Backbone Maintenance (Sunday 02:00 - 03:30 AM)',
              date: '15 Oct 2026 · IT & Systems Desk',
              category: 'SYSTEM UPDATE',
              badgeColor: 'bg-amber-50 text-amber-700 border-amber-200',
              body: 'Routine switch latency optimization for North Shore Pavilion rooms 201-215. Brief 15-minute maintenance reboot. Mobile 5G backup routers available at reception if needed.',
            },
          ].map((notice, idx) => (
            <div key={idx} className="p-6 rounded-2xl bg-slate-50/70 border border-slate-200/70 hover:border-slate-300 transition-colors shadow-2xs">
              <div className="flex items-center gap-2 mb-2 flex-wrap">
                <span className={`text-[10px] font-mono font-bold tracking-wider uppercase px-3 py-0.5 rounded-full border ${notice.badgeColor}`}>
                  {notice.category}
                </span>
                <span className="text-xs text-slate-400 font-mono">{notice.date}</span>
              </div>
              <h3 className="font-sans text-lg text-slate-900 font-bold mb-2">
                {notice.title}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed font-medium">{notice.body}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
