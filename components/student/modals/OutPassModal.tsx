'use client';

import React, { useState } from 'react';
import { X, Sparkles, KeyRound, ShieldCheck, Compass, Calendar, MapPin, Check } from 'lucide-react';
import { useStudent } from '../StudentContext';

export function OutPassModal() {
  const { isGatePassModalOpen, setIsGatePassModalOpen, awardXP } = useStudent();
  const [purpose, setPurpose] = useState('Weekend Home Visit (Family Residence)');
  const [destination, setDestination] = useState('');
  const [departure, setDeparture] = useState('');
  const [returnTime, setReturnTime] = useState('');
  const [agreed, setAgreed] = useState(false);

  if (!isGatePassModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsGatePassModalOpen(false);
    awardXP(30, 10, 'Out-Pass Teleport Request submitted to Warden Priya');
    setDestination('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-slate-900/40 backdrop-blur-md animate-fadeIn"
      onClick={() => setIsGatePassModalOpen(false)}
    >
      <div
        className="relative w-full max-w-lg bg-white/90 backdrop-blur-2xl text-slate-900 rounded-t-3xl sm:rounded-3xl p-6 sm:p-8 shadow-[0_25px_60px_rgba(0,0,0,0.15)] border border-white/80 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Mobile Drag Handle */}
        <div className="w-12 h-1 bg-slate-300 rounded-full mx-auto mb-3 sm:hidden" />

        <button
          onClick={() => setIsGatePassModalOpen(false)}
          aria-label="Close Out-Pass Modal"
          className="absolute top-4 right-4 sm:top-5 sm:right-5 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="mb-5 pb-4 border-b border-slate-100">
          <span className="text-[10px] uppercase tracking-wider font-bold text-indigo-700 bg-indigo-50 border border-indigo-200/60 px-2.5 py-0.5 rounded-full inline-flex items-center gap-1.5 mb-1.5">
            <Compass className="w-3.5 h-3.5" />
            Gate Movement &amp; Warden Desk
          </span>
          <h3 className="font-sans text-2xl text-slate-900 font-extrabold tracking-tight">
            Apply for Out-Station Pass
          </h3>
          <p className="text-xs text-slate-500 mt-1 font-medium">
            Weekend home visits, late study coffee nights &amp; outings require quick warden approval.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1.5">
              Purpose of Out-Pass
            </label>
            <select
              value={purpose}
              onChange={(e) => setPurpose(e.target.value)}
              className="w-full bg-slate-50/80 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 cursor-pointer"
            >
              <option value="Weekend Home Visit (Family Residence)">Weekend Home Visit (Family Residence)</option>
              <option value="Late Study Group / Central Library Pod">Late Study Group / Central Library Pod</option>
              <option value="Social Outing / Cultural Screening">Social Outing / Cultural Screening</option>
              <option value="Medical Consultation & Wellness Sanctuary">Medical Consultation &amp; Wellness</option>
              <option value="Academic Conference / Hackathon">Academic Conference / Hackathon</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1.5">
              Destination Location / Address
            </label>
            <div className="relative">
              <input
                type="text"
                required
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                placeholder="e.g. Family Residence, Indiranagar / Central Library Pod 3"
                className="w-full bg-slate-50/80 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 placeholder:text-slate-400"
              />
              <MapPin className="w-4 h-4 text-slate-400 absolute right-3.5 top-3 pointer-events-none" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Departure Time
              </label>
              <input
                type="datetime-local"
                required
                value={departure}
                onChange={(e) => setDeparture(e.target.value)}
                className="w-full bg-slate-50/80 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Expected Return
              </label>
              <input
                type="datetime-local"
                required
                value={returnTime}
                onChange={(e) => setReturnTime(e.target.value)}
                className="w-full bg-slate-50/80 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
              />
            </div>
          </div>

          <div className="flex items-center gap-2.5 pt-2">
            <input
              type="checkbox"
              id="curfew-consent"
              required
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              className="rounded accent-indigo-600 text-indigo-600 cursor-pointer w-4 h-4"
            />
            <label htmlFor="curfew-consent" className="text-xs text-slate-600 font-medium cursor-pointer">
              I confirm adherence to the 22:00 Curfew Shield &amp; parental acknowledgement.
            </label>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 mt-2 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-bold text-xs sm:text-sm tracking-wide transition-all shadow-md shadow-indigo-500/25 active:scale-95 cursor-pointer flex items-center justify-center gap-2"
          >
            <KeyRound className="w-4 h-4" />
            <span>Submit Fast-Travel Request (+30 XP)</span>
          </button>
        </form>
      </div>
    </div>
  );
}
