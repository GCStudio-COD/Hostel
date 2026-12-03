'use client';

import React from 'react';
import { Phone, Check, ShieldCheck, Users } from 'lucide-react';
import { useStudent } from '../StudentContext';

export function RoomTab() {
  const { setIsServiceModalOpen } = useStudent();

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-3xl border-2 border-black/10 p-6 sm:p-8 md:p-10 shadow-[0_8px_30px_rgba(0,0,0,0.03)]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-6 border-b border-slate-100">
          <div>
            <span className="text-[11px] font-black uppercase tracking-wider text-black bg-[#E5FE40] border border-black/15 px-3 py-1 rounded-full inline-flex items-center gap-1.5 shadow-2xs">
              <span>✦</span>
              Sanctuary Base Specification
            </span>
            <h2 className="font-sans text-2xl sm:text-3xl text-black font-black mt-2">
              Sanctuary Suite 204 — Deluxe Balcony
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1 font-semibold">
              Private Sun Balcony · Vanity Dressing Corner · Ensuite Modern Washroom · Lavender Floor
            </p>
          </div>
          <button
            onClick={() => setIsServiceModalOpen(true)}
            className="px-6 py-3 rounded-full bg-[#E5FE40] hover:bg-[#d8f032] text-black text-xs font-black tracking-tight shadow-sm active:scale-95 transition-all self-start sm:self-auto cursor-pointer flex items-center gap-2 border-2 border-black/15"
          >
            <span>Request Room Refresh</span>
            <span className="font-black text-sm">✦</span>
          </button>
        </div>

        {/* Co-op Roommates */}
        <div className="mb-8">
          <h3 className="font-sans text-lg sm:text-xl text-black font-black mb-4 flex items-center gap-2">
            <span>Suite Roommates</span>
            <Users className="w-4 h-4 stroke-[2.5]" />
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Self */}
            <div className="p-5 rounded-3xl bg-slate-50 border-2 border-black/10 flex items-center justify-between shadow-2xs">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-2xl bg-black text-[#E5FE40] font-black flex items-center justify-center text-sm shadow-xs border border-black/20">
                  MS
                </div>
                <div>
                  <p className="text-sm font-black text-black">Maya Sharma (You)</p>
                  <p className="text-xs text-slate-600 font-semibold">Bed A · Balcony Terrace Side</p>
                  <span className="inline-block mt-1 text-[10px] font-black uppercase text-black bg-[#E5FE40] border border-black/15 px-2.5 py-0.5 rounded-full">
                    Primary Resident
                  </span>
                </div>
              </div>
              <div className="text-right">
                <span className="text-xs font-black text-black bg-[#2CD776] px-3 py-1 rounded-full border border-black/15 flex items-center gap-1 shadow-2xs">
                  <ShieldCheck className="w-3.5 h-3.5 stroke-[2.5]" />
                  Synced
                </span>
              </div>
            </div>

            {/* Roommate */}
            <div className="p-5 rounded-3xl bg-slate-50 border-2 border-black/10 flex items-center justify-between shadow-2xs">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-2xl bg-[#F7A3D4] text-black font-black flex items-center justify-center text-sm shadow-xs border border-black/20">
                  ZK
                </div>
                <div>
                  <p className="text-sm font-black text-black">Zara Kapoor (Co-Op)</p>
                  <p className="text-xs text-slate-600 font-semibold">Bed B · Dressing Corner Side</p>
                  <span className="inline-block mt-1 text-[10px] font-black uppercase text-black bg-[#F7A3D4] border border-black/15 px-2.5 py-0.5 rounded-full">
                    Harmony 100%
                  </span>
                </div>
              </div>
              <div className="text-right">
                <a
                  href="tel:+919842100205"
                  className="p-3 rounded-full bg-white hover:bg-slate-100 text-black transition-colors border-2 border-black/15 flex items-center justify-center cursor-pointer shadow-xs active:scale-95"
                  title="Call Zara"
                >
                  <Phone className="w-4 h-4 stroke-[2.5]" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Base Durability & Amenities */}
        <div>
          <h3 className="font-sans text-lg sm:text-xl text-black font-black mb-4">
            Room Inventory &amp; Operating Durability
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
            {[
              { name: 'Split AC Unit', status: '100% HP · 21°C Cold', badge: 'bg-[#2CD776]' },
              { name: 'Balcony Terrace', status: 'Private Sun Deck', badge: 'bg-[#E5FE40]' },
              { name: 'Ensuite Geyser', status: '100% HP · Instant Hot', badge: 'bg-[#F7A3D4]' },
              { name: 'Wi-Fi 6 Router', status: '340 Mbps Hotspot', badge: 'bg-[#74C5FD]' },
            ].map((amenity, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-slate-50 border-2 border-black/10 shadow-2xs"
              >
                <div className="flex items-center gap-1.5 text-xs font-black text-black">
                  <span className={`w-2 h-2 rounded-full ${amenity.badge}`} />
                  <span>{amenity.name}</span>
                </div>
                <p className="text-[11px] text-slate-600 mt-1 font-bold">{amenity.status}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
