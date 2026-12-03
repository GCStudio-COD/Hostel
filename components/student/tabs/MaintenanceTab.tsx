'use client';

import React, { useState, useEffect } from 'react';
import { Wrench, Sparkles, CheckCircle2, Clock, AlertTriangle, ShieldCheck, Zap, Plus, UserCheck } from 'lucide-react';
import { useStudent } from '../StudentContext';
import { api, ServiceRequest } from '../../../lib/api';

interface GlitchTicket {
  id: string;
  title: string;
  category: string;
  date: string;
  status: 'RESOLVED' | 'IN_PROGRESS' | 'SCHEDULED';
  staff: string;
  note: string;
  rewardClaimed?: boolean;
}

const DEFAULT_SAMPLE_TICKETS: GlitchTicket[] = [
  {
    id: 'TKT-2026-382',
    title: 'Vanity mirror LED strip replacement',
    category: 'Electrical Hardware',
    date: 'Logged Oct 21 · Resolved Oct 21',
    status: 'RESOLVED',
    staff: 'Guild Tech: Dave K. (Electrician)',
    note: 'New warm 3000K LED strip installed. Vanity lumens running at 100% capacity.',
  },
  {
    id: 'TKT-2026-291',
    title: 'Balcony glass sliding door hinge lubrication',
    category: 'Base Carpentry',
    date: 'Logged Oct 12 · Resolved Oct 12',
    status: 'RESOLVED',
    staff: 'Guild Tech: Robert H. (Specialist)',
    note: 'Track cleaned and lubricated with silicone grease. Friction reduced to 0.',
  },
  {
    id: 'TKT-2026-118',
    title: 'Ensuite shower mixer pressure aerator calibration',
    category: 'Hydraulics & Plumbing',
    date: 'Logged Sep 24 · Resolved Sep 24',
    status: 'RESOLVED',
    staff: 'Guild Tech: Michael S. (Plumber)',
    note: 'High-pressure turbo aerator fitted, optimal 2.5 bar water pressure restored.',
  },
];

export function MaintenanceTab() {
  const { setIsServiceModalOpen, awardXP } = useStudent();
  const [liveTickets, setLiveTickets] = useState<ServiceRequest[]>([]);
  const [tickets, setTickets] = useState<GlitchTicket[]>(DEFAULT_SAMPLE_TICKETS);
  const [verifiedTickets, setVerifiedTickets] = useState<Record<string, boolean>>({});

  useEffect(() => {
    api.getServices({ roomNumber: '204' })
      .then((data) => {
        if (data && data.length > 0) {
          setLiveTickets(data);
        }
      })
      .catch((err) => {
        console.warn('Could not load live maintenance tickets:', err);
      });
  }, []);

  const handleVerifyTicket = (id: string, title: string) => {
    if (verifiedTickets[id]) return;
    setVerifiedTickets((prev) => ({ ...prev, [id]: true }));
    awardXP(50, 15, `Repair Verified for "${title}"! Rating logged to Facilities Team`);
  };

  return (
    <div className="space-y-6">
      {/* Main Base Quarters Panel */}
      <div className="bg-white/80 backdrop-blur-xl rounded-3xl border border-white/80 p-6 sm:p-8 md:p-10 shadow-[0_8px_30px_rgba(31,38,135,0.05)]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-6 border-b border-slate-100">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-50 border border-cyan-200 text-cyan-800 text-xs font-bold tracking-wide uppercase mb-2 shadow-2xs">
              <Wrench className="w-3.5 h-3.5 text-cyan-600" />
              <span>Facilities Desk · Suite 204</span>
            </div>
            <h2 className="font-sans text-2xl sm:text-3xl text-slate-900 font-extrabold tracking-tight">
              Service Requests &amp; Maintenance
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1 font-medium">
              Vanity lighting, split-AC cooling, ensuite geysers &amp; Wi-Fi 6 router maintenance.
            </p>
          </div>

          <button
            onClick={() => setIsServiceModalOpen(true)}
            className="px-5 py-2.5 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white text-xs font-bold tracking-wide transition-all shadow-sm shadow-indigo-500/20 active:scale-95 cursor-pointer self-start sm:self-auto flex items-center gap-2 border border-white/20"
          >
            <Plus className="w-4 h-4" />
            <span>New Service Ticket</span>
          </button>
        </div>

        {/* Sanctuary Health Quick Badges */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
          <div className="p-4 rounded-2xl bg-emerald-50/50 border border-emerald-200/70 flex items-center gap-3 shadow-2xs">
            <div className="w-10 h-10 rounded-xl bg-white text-emerald-600 flex items-center justify-center border border-emerald-200 shadow-xs">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Base Durability</p>
              <p className="text-base font-bold text-slate-900">98% HP · Pristine</p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-indigo-50/50 border border-indigo-200/70 flex items-center gap-3 shadow-2xs">
            <div className="w-10 h-10 rounded-xl bg-white text-indigo-600 flex items-center justify-center border border-indigo-200 shadow-xs">
              <Zap className="w-5 h-5 fill-indigo-600 text-indigo-600" />
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Active Glitches</p>
              <p className="text-base font-bold text-slate-900">0 Critical Alerts</p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-cyan-50/50 border border-cyan-200/70 flex items-center gap-3 shadow-2xs">
            <div className="w-10 h-10 rounded-xl bg-white text-cyan-600 flex items-center justify-center border border-cyan-200 shadow-xs">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Guild Dispatch Speed</p>
              <p className="text-base font-bold text-slate-900">Rank S · Avg 24 Mins</p>
            </div>
          </div>
        </div>

        {/* Tickets Stream */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2 flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
            <span>Suite Maintenance Tickets</span>
          </h3>

          {/* Live database tickets if available */}
          {liveTickets.map((srv) => (
            <div
              key={srv.id}
              className="p-5 rounded-2xl bg-slate-50/70 border border-slate-200/70 hover:border-slate-300 transition-colors shadow-2xs"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                <div className="flex items-center gap-2.5 flex-wrap">
                  <span className="font-mono text-xs font-bold text-indigo-700 bg-white border border-slate-200 px-2 py-0.5 rounded-md">
                    TKT-{srv.id.slice(0, 8).toUpperCase()}
                  </span>
                  <span className="text-sm font-bold text-slate-900">
                    {srv.serviceType.replace(/_/g, ' ')} in Suite {srv.roomNumber}
                  </span>
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase border flex items-center gap-1.5 self-start sm:self-auto ${
                    srv.status === 'COMPLETED'
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                      : 'bg-amber-50 text-amber-700 border-amber-200'
                  }`}
                >
                  <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                  <span>{srv.status}</span>
                </span>
              </div>
              <p className="text-xs text-slate-600 font-medium">
                {srv.instructions || 'Routine inspection requested.'}
              </p>
              <div className="mt-3 pt-3 border-t border-slate-200/60 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-500 font-medium">
                <span className="flex items-center gap-1.5">
                  <Clock className="w-3 h-3" />
                  Logged {new Date(srv.createdAt).toLocaleDateString()}
                </span>
                <span className="flex items-center gap-1.5 text-slate-700 font-semibold">
                  <UserCheck className="w-3 h-3" />
                  {srv.assignedStaff ? `Staff: ${srv.assignedStaff}` : `Priority: ${srv.urgency}`}
                </span>
              </div>
            </div>
          ))}

          {/* Sample default tickets */}
          {liveTickets.length === 0 &&
            tickets.map((ticket) => {
              const isVerified = verifiedTickets[ticket.id];
              return (
                <div
                  key={ticket.id}
                  className="p-5 rounded-2xl bg-slate-50/70 border border-slate-200/70 hover:border-slate-300 transition-colors shadow-2xs"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <span className="font-mono text-xs font-bold text-indigo-700 bg-white border border-slate-200 px-2 py-0.5 rounded-md">
                        {ticket.id}
                      </span>
                      <span className="text-sm font-bold text-slate-900">
                        {ticket.title}
                      </span>
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-white text-slate-600 border border-slate-200 font-medium">
                        {ticket.category}
                      </span>
                    </div>

                    <span className="px-3 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center gap-1.5 self-start sm:self-auto">
                      <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                      <span>{ticket.status}</span>
                    </span>
                  </div>

                  <p className="text-xs text-slate-600 font-medium mt-1">
                    {ticket.note}
                  </p>

                  <div className="mt-3 pt-3 border-t border-slate-200/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-500 font-medium">
                    <div className="flex items-center gap-3">
                      <span>{ticket.date}</span>
                      <span>·</span>
                      <span className="text-slate-700 font-semibold flex items-center gap-1">
                        <UserCheck className="w-3 h-3" />
                        {ticket.staff}
                      </span>
                    </div>

                    <button
                      onClick={() => handleVerifyTicket(ticket.id, ticket.title)}
                      disabled={isVerified}
                      className={`px-3 py-1 rounded-xl text-[11px] font-bold tracking-wide transition-all cursor-pointer flex items-center gap-1.5 self-start sm:self-auto border ${
                        isVerified
                          ? 'bg-slate-200 text-slate-500 border-slate-300 cursor-default'
                          : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border-emerald-200'
                      }`}
                    >
                      <CheckCircle2 className="w-3 h-3" />
                      <span>{isVerified ? 'Verified (+50 XP Claimed)' : 'Verify Fix (+50 XP)'}</span>
                    </button>
                  </div>
                </div>
              );
            })}
        </div>
      </div>
    </div>
  );
}
