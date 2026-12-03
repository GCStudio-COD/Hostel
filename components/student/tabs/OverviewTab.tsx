'use client';

import React from 'react';
import {
  Trophy,
  Gem,
  Zap,
  Gift,
  CheckCircle2,
  Wifi,
  Copy,
  Check,
  ArrowRight,
  Utensils,
  Clock,
} from 'lucide-react';
import { useStudent } from '../StudentContext';

export function OverviewTab() {
  const {
    quests,
    claimQuest,
    redeemPerk,
    blossomGems,
    copiedWifi,
    handleCopyWifi,
    setActiveTab,
  } = useStudent();

  const perkShop = [
    {
      id: 'perk-curfew',
      name: 'Late Curfew Token (+45m Grace)',
      cost: 200,
      desc: 'One-time extended curfew pass authorized by Warden Desk',
    },
    {
      id: 'perk-sundae',
      name: 'Rooftop Cafe Sundae Voucher',
      cost: 150,
      desc: 'Free warm brownie sundae at the 4th Floor Blossom Cafe',
    },
    {
      id: 'perk-laundry',
      name: 'Express Laundry Coin',
      cost: 100,
      desc: 'Same-day steam press & wash priority slot',
    },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-start">
      {/* Left Column (8 cols): Daily Quests & Grand Dining Hall */}
      <div className="lg:col-span-8 space-y-5 sm:space-y-6">
        {/* Daily Quests Board (matches "Today's quests" card in desktop mockup) */}
        <div className="bg-white rounded-[22px] border border-[#EEDDE3] p-5 sm:p-6 shadow-[0_1px_3px_rgba(136,24,68,0.04)]">
          <div className="flex items-start sm:items-center justify-between mb-4 pb-4 border-b border-[#F4E8EC] flex-wrap gap-3">
            <div>
              <h3 className="font-sans text-lg sm:text-xl text-[#1E141A] font-bold tracking-tight">
                Daily Residence Quests
              </h3>
              <p className="text-xs text-[#6E5A63] mt-0.5">
                Complete daily activities to boost standing XP and earn Blossom Gems
              </p>
            </div>
            <span className="text-[11px] font-mono font-medium text-[#6E5A63] bg-[#FDF2F5] border border-[#EEDDE3] px-3 py-1 rounded-full">
              Resets 00:00
            </span>
          </div>

          <div className="space-y-2.5">
            {quests.map((q) => (
              <div
                key={q.id}
                className={`p-3.5 sm:p-4 rounded-2xl border transition-colors duration-150 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                  q.isClaimed
                    ? 'bg-[#FDF2F5]/60 border-[#F3E2E8]'
                    : 'bg-[#FDF2F5] border-[#F0DCE3] hover:border-[#E2C2CE]'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 mt-0.5 border ${
                      q.isClaimed
                        ? 'bg-[#E5F7EC] border-[#C5EBD4] text-[#1D7A47]'
                        : q.isCompleted
                        ? 'bg-[#EFE9FD] border-[#DFD4FA] text-[#5B3FD3]'
                        : 'bg-white border-[#EEDDE3] text-[#881844]'
                    }`}
                  >
                    {q.isClaimed ? (
                      <Check className="w-4 h-4 stroke-[2.5]" />
                    ) : (
                      <Trophy className="w-4 h-4" />
                    )}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h4 className="text-sm font-semibold text-[#1E141A]">{q.title}</h4>
                      <span className="text-[10px] font-mono font-semibold text-[#5B3FD3] bg-[#EFE9FD] px-2 py-0.5 rounded-full">
                        +{q.xp} XP
                      </span>
                      <span className="text-[10px] font-mono font-semibold text-[#881844] bg-white border border-[#EEDDE3] px-2 py-0.5 rounded-full inline-flex items-center gap-1">
                        <Gem className="w-2.5 h-2.5" />
                        +{q.gems}
                      </span>
                    </div>
                    <p className="text-xs text-[#6E5A63] mt-0.5">{q.desc}</p>
                  </div>
                </div>

                <div className="shrink-0 self-start sm:self-auto">
                  {q.isClaimed ? (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#E5F7EC] text-[#1D7A47] text-xs font-semibold border border-[#C5EBD4]">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Claimed
                    </span>
                  ) : q.isCompleted ? (
                    <button
                      onClick={() => claimQuest(q.id)}
                      className="px-4 py-1.5 rounded-full bg-[#6857B8] hover:bg-[#5645A3] text-white text-xs font-semibold shadow-2xs active:scale-95 transition-all cursor-pointer inline-flex items-center gap-1.5"
                    >
                      <Zap className="w-3.5 h-3.5 fill-white" />
                      <span>Claim Reward</span>
                    </button>
                  ) : (
                    <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#FDF3E3] border border-[#F6DFB8] text-[#9A5B13] text-xs font-semibold">
                      <Clock className="w-3.5 h-3.5" />
                      In Progress
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Grand Dining Hall Timetable (matches "Today's mess menu" card in desktop mockup) */}
        <div className="bg-white rounded-[22px] border border-[#EEDDE3] p-5 sm:p-6 shadow-[0_1px_3px_rgba(136,24,68,0.04)]">
          <div className="flex items-start sm:items-center justify-between mb-4 pb-4 border-b border-[#F4E8EC] flex-wrap gap-3">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#FDF2F5] border border-[#EEDDE3] flex items-center justify-center text-[#881844]">
                <Utensils className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-sans text-lg sm:text-xl text-[#1E141A] font-bold tracking-tight">
                  Grand Dining Hall Timetable
                </h3>
                <p className="text-xs text-[#6E5A63] mt-0.5">
                  Daily nutritionist-curated meal menus with energy perks
                </p>
              </div>
            </div>
            <button
              onClick={() => setActiveTab('mess')}
              className="text-xs font-semibold text-[#881844] hover:bg-[#FDF2F5] inline-flex items-center gap-1 cursor-pointer transition-colors px-3.5 py-1.5 rounded-full bg-white border border-[#E6CFD7]"
            >
              <span>Full Menu</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-4 rounded-2xl bg-[#FDF2F5] border border-[#F3E2E8]">
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-[#6E5A63]">
                  Breakfast &middot; 07:30 – 10:00
                </span>
              </div>
              <p className="text-sm font-semibold text-[#1E141A]">Steamed Idli &amp; Berry Bowls</p>
              <p className="text-xs text-[#6E5A63] mt-1">
                Fresh sambar, filter coffee &amp; fruit bowl.
              </p>
              <span className="inline-block mt-2.5 text-[10px] font-mono font-semibold text-[#5B3FD3] bg-[#EFE9FD] px-2.5 py-0.5 rounded-full">
                +20 Focus
              </span>
            </div>

            <div className="p-4 rounded-2xl bg-[#FDF2F5] border border-[#D8B4C2] ring-1 ring-[#881844]/10">
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-[#881844]">
                  Lunch &middot; 12:30 – 14:30 (Live)
                </span>
              </div>
              <p className="text-sm font-semibold text-[#1E141A]">Basmati Jeera Rice &amp; Paneer</p>
              <p className="text-xs text-[#6E5A63] mt-1">
                Dal makhani, ghee phulkas &amp; garden salad.
              </p>
              <span className="inline-block mt-2.5 text-[10px] font-mono font-semibold text-[#1D7A47] bg-[#E5F7EC] px-2.5 py-0.5 rounded-full">
                +40 Stamina
              </span>
            </div>

            <div className="p-4 rounded-2xl bg-[#FDF2F5] border border-[#F3E2E8]">
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-[#6E5A63]">
                  Dinner &middot; 19:30 – 21:30
                </span>
              </div>
              <p className="text-sm font-semibold text-[#1E141A]">Kadai Veggies &amp; Phulkas</p>
              <p className="text-xs text-[#6E5A63] mt-1">
                Corn palak, coastal curry &amp; saffron kheer.
              </p>
              <span className="inline-block mt-2.5 text-[10px] font-mono font-semibold text-[#9A5B13] bg-[#FDF3E3] px-2.5 py-0.5 rounded-full">
                +50 HP Recovery
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Right Column (4 cols): Rewards Vault & Wi-Fi Hotspot */}
      <div className="lg:col-span-4 space-y-5 sm:space-y-6">
        {/* Rewards Vault / Perks Shop */}
        <div className="bg-white rounded-[22px] border border-[#EEDDE3] p-5 sm:p-6 shadow-[0_1px_3px_rgba(136,24,68,0.04)]">
          <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#F4E8EC] flex-wrap gap-2">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-[#FDF2F5] border border-[#EEDDE3] flex items-center justify-center text-[#881844]">
                <Gift className="w-4 h-4" />
              </div>
              <h4 className="font-sans text-base sm:text-lg text-[#1E141A] font-bold">
                Rewards Vault
              </h4>
            </div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EFE9FD] border border-[#DFD4FA] text-[#5B3FD3] text-xs font-mono font-semibold">
              <Gem className="w-3.5 h-3.5" />
              <span>{blossomGems} Gems</span>
            </div>
          </div>

          <div className="space-y-3">
            {perkShop.map((perk) => (
              <div
                key={perk.id}
                className="p-3.5 rounded-2xl bg-[#FDF2F5] border border-[#F3E2E8] flex flex-col justify-between gap-2.5"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h5 className="text-xs font-semibold text-[#1E141A] leading-snug">
                      {perk.name}
                    </h5>
                    <span className="text-[11px] font-mono font-semibold text-[#881844] bg-white px-2 py-0.5 rounded-full border border-[#EEDDE3] inline-flex items-center gap-1 shrink-0">
                      <Gem className="w-3 h-3" />
                      {perk.cost}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#6E5A63] mt-1 leading-snug">{perk.desc}</p>
                </div>

                <button
                  onClick={() => redeemPerk(perk.name, perk.cost)}
                  className={`w-full py-2 rounded-xl text-xs font-semibold transition-all duration-150 cursor-pointer ${
                    blossomGems >= perk.cost
                      ? 'bg-[#881844] hover:bg-[#6E1236] text-white shadow-2xs active:scale-98'
                      : 'bg-white text-[#9D8792] border border-[#EEDDE3] cursor-not-allowed'
                  }`}
                >
                  {blossomGems >= perk.cost ? 'Unlock Perk' : 'Need More Gems'}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Wi-Fi 5G Key Hotspot */}
        <div className="bg-white rounded-[22px] p-5 sm:p-6 border border-[#EEDDE3] shadow-[0_1px_3px_rgba(136,24,68,0.04)]">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-[#1D7A47] bg-[#E5F7EC] px-2.5 py-1 rounded-full border border-[#C5EBD4] inline-flex items-center gap-1.5">
              <Zap className="w-3 h-3 fill-[#1D7A47]" />
              High-Speed 5G AP
            </span>
            <Wifi className="w-4 h-4 text-[#881844]" />
          </div>
          <h4 className="font-sans text-base sm:text-lg font-bold text-[#1E141A]">
            Suite 204 Hotspot
          </h4>
          <p className="text-xs text-[#6E5A63] mt-0.5">
            Latency: 12ms &middot; 340 Mbps symmetrical bandwidth.
          </p>

          <div className="mt-4 p-3.5 rounded-2xl bg-[#FDF2F5] border border-[#F3E2E8] flex items-center justify-between gap-2">
            <div>
              <p className="text-[10px] text-[#8B7580] uppercase font-mono font-medium">Keyphrase</p>
              <p className="text-xs font-mono font-bold text-[#1E141A] tracking-wider mt-0.5">
                Blossom#Girls5G
              </p>
            </div>
            <button
              onClick={handleCopyWifi}
              className="px-3.5 py-2 rounded-xl bg-white hover:bg-[#FAF5F7] text-[#881844] text-xs font-semibold cursor-pointer active:scale-95 transition-all inline-flex items-center gap-1.5 border border-[#E6CFD7]"
            >
              {copiedWifi ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#1D7A47]" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy Key</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
