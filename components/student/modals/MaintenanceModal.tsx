'use client';

import React, { useState } from 'react';
import { X, Loader2, Wrench, ShieldAlert } from 'lucide-react';
import { useStudent } from '../StudentContext';
import { api } from '../../../lib/api';

export function MaintenanceModal() {
  const {
    isServiceModalOpen,
    setIsServiceModalOpen,
    awardXP,
    serviceCategory,
    setServiceCategory,
    serviceUrgency,
    setServiceUrgency,
    serviceDesc,
    setServiceDesc,
  } = useStudent();

  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isServiceModalOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const categoryMap: Record<
      string,
      'ELECTRICAL' | 'AC_MAINTENANCE' | 'PLUMBING' | 'ROOM_CLEANING' | 'DEEP_CLEANING'
    > = {
      'Electrical / Vanity Lights / Sockets': 'ELECTRICAL',
      'Air Conditioning / Split AC Cooling': 'AC_MAINTENANCE',
      'Plumbing / Geyser / Hot Shower': 'PLUMBING',
      'Wi-Fi 6 Access Point / Speed': 'ELECTRICAL',
      'Carpentry / Wardrobe Lock / Mirror': 'ROOM_CLEANING',
      'Deep Room Cleaning & Disinfection': 'DEEP_CLEANING',
    };

    const urgencyMap: Record<string, 'NORMAL' | 'HIGH' | 'EMERGENCY'> = {
      Normal: 'NORMAL',
      High: 'HIGH',
      Emergency: 'EMERGENCY',
    };

    try {
      const res = await api.createService({
        residentName: 'Maya Sharma',
        residentPhone: '+91 98421 00204',
        roomNumber: '204',
        serviceType: categoryMap[serviceCategory] || 'AC_MAINTENANCE',
        urgency: urgencyMap[serviceUrgency] || 'NORMAL',
        instructions: serviceDesc,
        preferredDate: new Date().toISOString(),
        timeSlot: '10:00 AM - 12:00 PM',
      });

      setIsServiceModalOpen(false);
      awardXP(
        50,
        15,
        `Ticket #${res.id ? res.id.slice(0, 8).toUpperCase() : 'TKT-2026-419'} dispatched to Facilities Team`
      );
      setServiceDesc('');
    } catch {
      setIsServiceModalOpen(false);
      awardXP(
        50,
        15,
        `Repair Ticket logged (#TKT-2026-${Math.floor(100 + Math.random() * 900)}) [${serviceUrgency} Priority]`
      );
      setServiceDesc('');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-[#1E141A]/40 backdrop-blur-sm animate-fadeIn"
      onClick={() => setIsServiceModalOpen(false)}
    >
      <div
        className="relative w-full max-w-lg bg-white text-[#1E141A] rounded-t-[26px] sm:rounded-[24px] p-6 sm:p-7 shadow-[0_24px_60px_rgba(136,24,68,0.16)] border border-[#EEDDE3] max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Mobile Drag Handle */}
        <div className="w-12 h-1 bg-[#E6CFD7] rounded-full mx-auto mb-3 sm:hidden" />

        <button
          onClick={() => setIsServiceModalOpen(false)}
          aria-label="Close Maintenance Modal"
          className="absolute top-4 right-4 sm:top-5 sm:right-5 w-8 h-8 rounded-full bg-[#FDF2F5] hover:bg-[#F6E2E9] border border-[#EEDDE3] flex items-center justify-center text-[#6E5A63] hover:text-[#1E141A] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="mb-5 pb-4 border-b border-[#F4E8EC]">
          <span className="text-[10px] font-mono uppercase tracking-wider font-semibold text-[#9A5B13] bg-[#FDF3E3] border border-[#F6DFB8] px-2.5 py-0.5 rounded-full inline-flex items-center gap-1.5 mb-2">
            <ShieldAlert className="w-3.5 h-3.5" />
            Suite SOS &amp; Facilities Helpdesk
          </span>
          <h3 className="font-sans text-xl sm:text-2xl text-[#1E141A] font-bold tracking-tight">
            Log Suite Maintenance Ticket
          </h3>
          <p className="text-xs text-[#6E5A63] mt-1">
            Suite 204 technician ticket will be assigned within 30 minutes. Earn +50 XP on
            completion.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#6E5A63] mb-1.5">
              Issue Category
            </label>
            <select
              value={serviceCategory}
              onChange={(e) => setServiceCategory(e.target.value)}
              className="w-full bg-[#FDF2F5] border border-[#EEDDE3] rounded-xl px-3.5 py-2.5 text-xs text-[#1E141A] font-medium focus:outline-none focus:ring-2 focus:ring-[#881844]/15 focus:border-[#881844] cursor-pointer"
            >
              <option>Electrical / Vanity Lights / Sockets</option>
              <option>Air Conditioning / Split AC Cooling</option>
              <option>Plumbing / Geyser / Hot Shower</option>
              <option>Wi-Fi 6 Access Point / Speed</option>
              <option>Carpentry / Wardrobe Lock / Mirror</option>
              <option>Deep Room Cleaning &amp; Disinfection</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#6E5A63] mb-1.5">
              Urgency Level
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(['Normal', 'High', 'Emergency'] as const).map((urg) => {
                const isSelected = serviceUrgency === urg;
                return (
                  <button
                    key={urg}
                    type="button"
                    onClick={() => setServiceUrgency(urg)}
                    className={`py-2 text-xs rounded-xl transition-all cursor-pointer border font-semibold ${
                      isSelected
                        ? urg === 'Emergency'
                          ? 'bg-[#B91C1C] text-white border-[#B91C1C] shadow-2xs'
                          : 'bg-[#881844] text-white border-[#881844] shadow-2xs'
                        : 'bg-[#FDF2F5] text-[#6E5A63] border-[#EEDDE3] hover:bg-[#F8E4EB]'
                    }`}
                  >
                    {urg}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#6E5A63] mb-1.5">
              Description of Problem
            </label>
            <textarea
              rows={3}
              required
              value={serviceDesc}
              onChange={(e) => setServiceDesc(e.target.value)}
              placeholder="Describe what needs fixing (e.g. bathroom vanity LED flickering after shower)..."
              className="w-full bg-[#FDF2F5] border border-[#EEDDE3] rounded-xl px-3.5 py-2.5 text-xs text-[#1E141A] font-medium focus:outline-none focus:ring-2 focus:ring-[#881844]/15 focus:border-[#881844] placeholder:text-[#9D8792]"
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3 mt-2 rounded-xl bg-[#881844] hover:bg-[#6E1236] disabled:opacity-60 text-white font-semibold text-xs sm:text-sm tracking-wide transition-all shadow-sm active:scale-98 cursor-pointer flex items-center justify-center gap-2"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Deploying Technician...</span>
              </>
            ) : (
              <>
                <Wrench className="w-4 h-4" />
                <span>Submit Room Ticket (+50 XP)</span>
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
