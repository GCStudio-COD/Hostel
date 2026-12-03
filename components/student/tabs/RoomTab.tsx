'use client';

import React from 'react';
import { Phone, ShieldCheck, Users } from 'lucide-react';
import { useStudent } from '../StudentContext';

export function RoomTab() {
  const { setIsServiceModalOpen } = useStudent();

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-[22px] border border-[#EEDDE3] p-5 sm:p-7 shadow-[0_1px_3px_rgba(136,24,68,0.04)]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-5 border-b border-[#F4E8EC]">
          <div>
            <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#881844] bg-[#FDF2F5] border border-[#EEDDE3] px-3 py-1 rounded-full inline-flex items-center gap-1.5">
              Sanctuary Base Specification
            </span>
            <h2 className="font-sans text-xl sm:text-2xl text-[#1E141A] font-bold mt-2">
              Sanctuary Suite 204 — Deluxe Balcony
            </h2>
            <p className="text-xs sm:text-sm text-[#6E5A63] mt-1">
              Private Sun Balcony &middot; Vanity Dressing Corner &middot; Ensuite Modern Washroom
              &middot; Lavender Floor
            </p>
          </div>
          <button
            onClick={() => setIsServiceModalOpen(true)}
            className="px-5 py-2.5 rounded-xl bg-[#881844] hover:bg-[#6E1236] text-white text-xs font-semibold shadow-2xs active:scale-98 transition-all self-start sm:self-auto cursor-pointer inline-flex items-center gap-2"
          >
            <span>Request Room Refresh</span>
          </button>
        </div>

        {/* Co-op Roommates */}
        <div className="mb-7">
          <h3 className="font-sans text-base sm:text-lg text-[#1E141A] font-bold mb-3.5 flex items-center gap-2">
            <span>Suite Roommates</span>
            <Users className="w-4 h-4 text-[#881844]" />
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {/* Self */}
            <div className="p-4 sm:p-5 rounded-2xl bg-[#FDF2F5] border border-[#F3E2E8] flex items-center justify-between gap-3">
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-full bg-[#881844] text-white font-bold flex items-center justify-center text-sm shrink-0">
                  MS
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#1E141A]">Maya Sharma (You)</p>
                  <p className="text-xs text-[#6E5A63]">Bed A &middot; Balcony Terrace Side</p>
                  <span className="inline-block mt-1.5 text-[10px] font-semibold uppercase text-[#881844] bg-white border border-[#EEDDE3] px-2.5 py-0.5 rounded-full">
                    Primary Resident
                  </span>
                </div>
              </div>
              <span className="text-xs font-semibold text-[#1D7A47] bg-[#E5F7EC] px-3 py-1 rounded-full border border-[#C5EBD4] inline-flex items-center gap-1 shrink-0">
                <ShieldCheck className="w-3.5 h-3.5" />
                Synced
              </span>
            </div>

            {/* Roommate */}
            <div className="p-4 sm:p-5 rounded-2xl bg-[#FDF2F5] border border-[#F3E2E8] flex items-center justify-between gap-3">
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-full bg-[#6857B8] text-white font-bold flex items-center justify-center text-sm shrink-0">
                  ZK
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#1E141A]">Zara Kapoor (Co-Op)</p>
                  <p className="text-xs text-[#6E5A63]">Bed B &middot; Dressing Corner Side</p>
                  <span className="inline-block mt-1.5 text-[10px] font-semibold uppercase text-[#5B3FD3] bg-[#EFE9FD] border border-[#DFD4FA] px-2.5 py-0.5 rounded-full">
                    Harmony 100%
                  </span>
                </div>
              </div>
              <a
                href="tel:+919842100205"
                className="w-10 h-10 rounded-full bg-white hover:bg-[#FAF5F7] text-[#881844] transition-colors border border-[#E6CFD7] flex items-center justify-center cursor-pointer active:scale-95 shrink-0"
                title="Call Zara"
              >
                <Phone className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Base Durability & Amenities */}
        <div>
          <h3 className="font-sans text-base sm:text-lg text-[#1E141A] font-bold mb-3.5">
            Room Inventory &amp; Operating Durability
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { name: 'Split AC Unit', status: '100% HP · 21°C Cold', badge: 'bg-[#1D7A47]' },
              { name: 'Balcony Terrace', status: 'Private Sun Deck', badge: 'bg-[#881844]' },
              { name: 'Ensuite Geyser', status: '100% HP · Instant Hot', badge: 'bg-[#C26A14]' },
              { name: 'Wi-Fi 6 Router', status: '340 Mbps Hotspot', badge: 'bg-[#6857B8]' },
            ].map((amenity, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-[#FDF2F5] border border-[#F3E2E8]"
              >
                <div className="flex items-center gap-2 text-xs font-semibold text-[#1E141A]">
                  <span className={`w-2 h-2 rounded-full ${amenity.badge} shrink-0`} />
                  <span>{amenity.name}</span>
                </div>
                <p className="text-[11px] text-[#6E5A63] mt-1 font-mono">{amenity.status}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
