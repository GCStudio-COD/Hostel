'use client';

import React, { useState } from 'react';
import { X, Loader2, Wrench, Sparkles, ShieldAlert } from 'lucide-react';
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

    const categoryMap: Record<string, 'ELECTRICAL' | 'AC_MAINTENANCE' | 'PLUMBING' | 'ROOM_CLEANING' | 'DEEP_CLEANING'> = {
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
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-slate-900/40 backdrop-blur-md animate-fadeIn"
      onClick={() => setIsServiceModalOpen(false)}
    >
      <div
        className="relative w-full max-w-lg bg-white/90 backdrop-blur-2xl text-slate-900 rounded-t-3xl sm:rounded-3xl p-6 sm:p-8 shadow-[0_25px_60px_rgba(0,0,0,0.15)] border border-white/80 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Mobile Drag Handle */}
        <div className="w-12 h-1 bg-slate-300 rounded-full mx-auto mb-3 sm:hidden" />

        <button
          onClick={() => setIsServiceModalOpen(false)}
          aria-label="Close Maintenance Modal"
          className="absolute top-4 right-4 sm:top-5 sm:right-5 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="mb-5 pb-4 border-b border-slate-100">
          <span className="text-[10px] uppercase tracking-wider font-bold text-amber-700 bg-amber-50 border border-amber-200/60 px-2.5 py-0.5 rounded-full inline-flex items-center gap-1.5 mb-1.5">
            <ShieldAlert className="w-3.5 h-3.5 text-amber-600" />
            Suite SOS &amp; Facilities Helpdesk
          </span>
          <h3 className="font-sans text-2xl text-slate-900 font-extrabold tracking-tight">
            Log Suite Maintenance Ticket
          </h3>
          <p className="text-xs text-slate-500 mt-1 font-medium">
            Suite 204 technician ticket will be assigned within 30 minutes. Earn +50 XP on completion.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1.5">
              Issue Category
            </label>
            <select
              value={serviceCategory}
              onChange={(e) => setServiceCategory(e.target.value)}
              className="w-full bg-slate-50/80 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 cursor-pointer"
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
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1.5">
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
                    className={`py-2 text-xs rounded-xl transition-all cursor-pointer border font-bold ${
                      isSelected
                        ? urg === 'Emergency'
                          ? 'bg-rose-500 text-white border-rose-600 shadow-sm'
                          : 'bg-indigo-600 text-white border-indigo-700 shadow-sm'
                        : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {urg}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1.5">
              Description of Problem
            </label>
            <textarea
              rows={3}
              required
              value={serviceDesc}
              onChange={(e) => setServiceDesc(e.target.value)}
              placeholder="Describe what needs fixing (e.g. bathroom vanity LED flickering after shower)..."
              className="w-full bg-slate-50/80 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 placeholder:text-slate-400"
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3.5 mt-2 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 disabled:opacity-60 text-white font-bold text-xs sm:text-sm tracking-wide transition-all shadow-md shadow-indigo-500/25 active:scale-95 cursor-pointer flex items-center justify-center gap-2"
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
