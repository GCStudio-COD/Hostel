'use client';

import React, { useState } from 'react';
import { X, KeyRound, Compass, MapPin } from 'lucide-react';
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
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-[#1E141A]/40 backdrop-blur-sm animate-fadeIn"
      onClick={() => setIsGatePassModalOpen(false)}
    >
      <div
        className="relative w-full max-w-lg bg-white text-[#1E141A] rounded-t-[26px] sm:rounded-[24px] p-6 sm:p-7 shadow-[0_24px_60px_rgba(136,24,68,0.16)] border border-[#EEDDE3] max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Mobile Drag Handle */}
        <div className="w-12 h-1 bg-[#E6CFD7] rounded-full mx-auto mb-3 sm:hidden" />

        <button
          onClick={() => setIsGatePassModalOpen(false)}
          aria-label="Close Out-Pass Modal"
          className="absolute top-4 right-4 sm:top-5 sm:right-5 w-8 h-8 rounded-full bg-[#FDF2F5] hover:bg-[#F6E2E9] border border-[#EEDDE3] flex items-center justify-center text-[#6E5A63] hover:text-[#1E141A] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="mb-5 pb-4 border-b border-[#F4E8EC]">
          <span className="text-[10px] font-mono uppercase tracking-wider font-semibold text-[#881844] bg-[#FDF2F5] border border-[#EEDDE3] px-2.5 py-0.5 rounded-full inline-flex items-center gap-1.5 mb-2">
            <Compass className="w-3.5 h-3.5" />
            Gate Movement &amp; Warden Desk
          </span>
          <h3 className="font-sans text-xl sm:text-2xl text-[#1E141A] font-bold tracking-tight">
            Apply for Out-Station Pass
          </h3>
          <p className="text-xs text-[#6E5A63] mt-1">
            Weekend home visits, late study coffee nights &amp; outings require quick warden
            approval.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#6E5A63] mb-1.5">
              Purpose of Out-Pass
            </label>
            <select
              value={purpose}
              onChange={(e) => setPurpose(e.target.value)}
              className="w-full bg-[#FDF2F5] border border-[#EEDDE3] rounded-xl px-3.5 py-2.5 text-xs text-[#1E141A] font-medium focus:outline-none focus:ring-2 focus:ring-[#881844]/15 focus:border-[#881844] cursor-pointer"
            >
              <option value="Weekend Home Visit (Family Residence)">
                Weekend Home Visit (Family Residence)
              </option>
              <option value="Late Study Group / Central Library Pod">
                Late Study Group / Central Library Pod
              </option>
              <option value="Social Outing / Cultural Screening">
                Social Outing / Cultural Screening
              </option>
              <option value="Medical Consultation & Wellness Sanctuary">
                Medical Consultation &amp; Wellness
              </option>
              <option value="Academic Conference / Hackathon">
                Academic Conference / Hackathon
              </option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#6E5A63] mb-1.5">
              Destination Location / Address
            </label>
            <div className="relative">
              <input
                type="text"
                required
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                placeholder="e.g. Family Residence, Indiranagar / Central Library Pod 3"
                className="w-full bg-[#FDF2F5] border border-[#EEDDE3] rounded-xl px-3.5 py-2.5 text-xs text-[#1E141A] font-medium focus:outline-none focus:ring-2 focus:ring-[#881844]/15 focus:border-[#881844] placeholder:text-[#9D8792]"
              />
              <MapPin className="w-4 h-4 text-[#8B7580] absolute right-3.5 top-2.5 pointer-events-none" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#6E5A63] mb-1.5">
                Departure Time
              </label>
              <input
                type="datetime-local"
                required
                value={departure}
                onChange={(e) => setDeparture(e.target.value)}
                className="w-full bg-[#FDF2F5] border border-[#EEDDE3] rounded-xl px-3 py-2 text-xs text-[#1E141A] font-medium focus:outline-none focus:ring-2 focus:ring-[#881844]/15 focus:border-[#881844]"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#6E5A63] mb-1.5">
                Expected Return
              </label>
              <input
                type="datetime-local"
                required
                value={returnTime}
                onChange={(e) => setReturnTime(e.target.value)}
                className="w-full bg-[#FDF2F5] border border-[#EEDDE3] rounded-xl px-3 py-2 text-xs text-[#1E141A] font-medium focus:outline-none focus:ring-2 focus:ring-[#881844]/15 focus:border-[#881844]"
              />
            </div>
          </div>

          <div className="flex items-center gap-2.5 pt-1">
            <input
              type="checkbox"
              id="curfew-consent"
              required
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              className="rounded accent-[#881844] cursor-pointer w-4 h-4"
            />
            <label htmlFor="curfew-consent" className="text-xs text-[#6E5A63] cursor-pointer">
              I confirm adherence to the 22:00 Curfew Shield &amp; parental acknowledgement.
            </label>
          </div>

          <button
            type="submit"
            className="w-full py-3 mt-2 rounded-xl bg-[#881844] hover:bg-[#6E1236] text-white font-semibold text-xs sm:text-sm tracking-wide transition-all shadow-sm active:scale-98 cursor-pointer flex items-center justify-center gap-2"
          >
            <KeyRound className="w-4 h-4" />
            <span>Submit Fast-Travel Request (+30 XP)</span>
          </button>
        </form>
      </div>
    </div>
  );
}
