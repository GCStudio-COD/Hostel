'use client';

import React, { useState, useEffect } from 'react';
import {
  Wrench,
  Sparkles,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Zap,
  Plus,
  UserCheck,
} from 'lucide-react';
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
  const [tickets] = useState<GlitchTicket[]>(DEFAULT_SAMPLE_TICKETS);
  const [verifiedTickets, setVerifiedTickets] = useState<Record<string, boolean>>({});

  useEffect(() => {
    api
      .getServices({ roomNumber: '204' })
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
      <div className="bg-white rounded-[22px] border border-[#EEDDE3] p-5 sm:p-7 shadow-[0_1px_3px_rgba(136,24,68,0.04)]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-5 border-b border-[#F4E8EC]">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FDF2F5] border border-[#EEDDE3] text-[#881844] text-[11px] font-mono font-semibold tracking-wider uppercase mb-2">
              <Wrench className="w-3.5 h-3.5" />
              <span>Facilities Desk · Suite 204</span>
            </div>
            <h2 className="font-sans text-xl sm:text-2xl text-[#1E141A] font-bold tracking-tight">
              Service Requests &amp; Maintenance
            </h2>
            <p className="text-xs sm:text-sm text-[#6E5A63] mt-1">
              Vanity lighting, split-AC cooling, ensuite geysers &amp; Wi-Fi 6 router maintenance.
            </p>
          </div>

          <button
            onClick={() => setIsServiceModalOpen(true)}
            className="px-5 py-2.5 rounded-xl bg-[#881844] hover:bg-[#6E1236] text-white text-xs font-semibold transition-all shadow-2xs active:scale-98 cursor-pointer self-start sm:self-auto inline-flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            <span>New Service Ticket</span>
          </button>
        </div>

        {/* Sanctuary Health Quick Badges */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 mb-6">
          <div className="p-4 rounded-2xl bg-[#FDF2F5] border border-[#F3E2E8] flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#E5F7EC] text-[#1D7A47] flex items-center justify-center border border-[#C5EBD4] shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[10px] font-mono font-semibold uppercase tracking-wider text-[#6E5A63]">
                Base Durability
              </p>
              <p className="text-sm sm:text-base font-bold text-[#1E141A]">98% HP · Pristine</p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#FDF2F5] border border-[#F3E2E8] flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#EFE9FD] text-[#5B3FD3] flex items-center justify-center border border-[#DFD4FA] shrink-0">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[10px] font-mono font-semibold uppercase tracking-wider text-[#6E5A63]">
                Active Glitches
              </p>
              <p className="text-sm sm:text-base font-bold text-[#1E141A]">0 Critical Alerts</p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#FDF2F5] border border-[#F3E2E8] flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#FDF3E3] text-[#9A5B13] flex items-center justify-center border border-[#F6DFB8] shrink-0">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[10px] font-mono font-semibold uppercase tracking-wider text-[#6E5A63]">
                Guild Dispatch Speed
              </p>
              <p className="text-sm sm:text-base font-bold text-[#1E141A]">Rank S · Avg 24 Mins</p>
            </div>
          </div>
        </div>

        {/* Tickets Stream */}
        <div className="space-y-3">
          <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-[#6E5A63] mb-2 flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-[#881844]" />
            <span>Suite Maintenance Tickets</span>
          </h3>

          {/* Live database tickets if available */}
          {liveTickets.map((srv) => (
            <div
              key={srv.id}
              className="p-4 sm:p-5 rounded-2xl bg-[#FDF2F5] border border-[#F3E2E8]"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                <div className="flex items-center gap-2.5 flex-wrap">
                  <span className="font-mono text-xs font-semibold text-[#881844] bg-white border border-[#EEDDE3] px-2.5 py-0.5 rounded-lg">
                    TKT-{srv.id.slice(0, 8).toUpperCase()}
                  </span>
                  <span className="text-sm font-semibold text-[#1E141A]">
                    {srv.serviceType.replace(/_/g, ' ')} in Suite {srv.roomNumber}
                  </span>
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-[10px] font-semibold tracking-wider uppercase border inline-flex items-center gap-1.5 self-start sm:self-auto ${
                    srv.status === 'COMPLETED'
                      ? 'bg-[#E5F7EC] text-[#1D7A47] border-[#C5EBD4]'
                      : 'bg-[#FDF3E3] text-[#9A5B13] border-[#F6DFB8]'
                  }`}
                >
                  <CheckCircle2 className="w-3 h-3" />
                  <span>{srv.status}</span>
                </span>
              </div>
              <p className="text-xs text-[#6E5A63]">
                {srv.instructions || 'Routine inspection requested.'}
              </p>
              <div className="mt-3 pt-3 border-t border-[#EEDDE3] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#6E5A63]">
                <span className="inline-flex items-center gap-1.5 font-mono">
                  <Clock className="w-3 h-3" />
                  Logged {new Date(srv.createdAt).toLocaleDateString()}
                </span>
                <span className="inline-flex items-center gap-1.5 text-[#1E141A] font-medium">
                  <UserCheck className="w-3 h-3 text-[#881844]" />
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
                  className="p-4 sm:p-5 rounded-2xl bg-[#FDF2F5] border border-[#F3E2E8]"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <span className="font-mono text-xs font-semibold text-[#881844] bg-white border border-[#EEDDE3] px-2.5 py-0.5 rounded-lg">
                        {ticket.id}
                      </span>
                      <span className="text-sm font-semibold text-[#1E141A]">{ticket.title}</span>
                      <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-white text-[#6E5A63] border border-[#EEDDE3] font-medium">
                        {ticket.category}
                      </span>
                    </div>

                    <span className="px-3 py-1 rounded-full text-[10px] font-semibold tracking-wider uppercase bg-[#E5F7EC] text-[#1D7A47] border border-[#C5EBD4] inline-flex items-center gap-1.5 self-start sm:self-auto">
                      <CheckCircle2 className="w-3 h-3" />
                      <span>{ticket.status}</span>
                    </span>
                  </div>

                  <p className="text-xs text-[#6E5A63] mt-1">{ticket.note}</p>

                  <div className="mt-3 pt-3 border-t border-[#EEDDE3] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#6E5A63]">
                    <div className="flex items-center gap-3 flex-wrap">
                      <span className="font-mono text-[11px]">{ticket.date}</span>
                      <span>&middot;</span>
                      <span className="text-[#1E141A] font-medium inline-flex items-center gap-1">
                        <UserCheck className="w-3 h-3 text-[#881844]" />
                        {ticket.staff}
                      </span>
                    </div>

                    <button
                      onClick={() => handleVerifyTicket(ticket.id, ticket.title)}
                      disabled={isVerified}
                      className={`px-3.5 py-1.5 rounded-full text-[11px] font-semibold transition-all cursor-pointer inline-flex items-center gap-1.5 self-start sm:self-auto ${
                        isVerified
                          ? 'bg-[#E5F7EC] text-[#1D7A47] border border-[#C5EBD4] cursor-default'
                          : 'bg-[#6857B8] hover:bg-[#5645A3] text-white'
                      }`}
                    >
                      <CheckCircle2 className="w-3 h-3" />
                      <span>
                        {isVerified ? 'Verified (+50 XP Claimed)' : 'Verify Fix (+50 XP)'}
                      </span>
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
