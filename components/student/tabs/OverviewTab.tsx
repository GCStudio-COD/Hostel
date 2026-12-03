'use client';

import React from 'react';
import { Target, Trophy, Gem, Zap, Gift, CheckCircle2, Wifi, Copy, Check, ArrowRight, Utensils, Clock } from 'lucide-react';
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
    { id: 'perk-curfew', name: 'Late Curfew Token (+45m Grace)', cost: 200, desc: 'One-time extended curfew pass authorized by Warden Desk' },
    { id: 'perk-sundae', name: 'Rooftop Cafe Sundae Voucher', cost: 150, desc: 'Free warm brownie sundae at the 4th Floor Blossom Cafe' },
    { id: 'perk-laundry', name: 'Express Laundry Coin', cost: 100, desc: 'Same-day steam press & wash priority slot' },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-start">
      {/* Left Column (8 cols): Daily Quests & Grand Tavern Feast */}
      <div className="lg:col-span-8 space-y-6">
        {/* Daily Quests Board */}
        <div className="bg-white rounded-3xl border-2 border-black/10 p-5 sm:p-7 shadow-[0_8px_30px_rgba(0,0,0,0.03)]">
          <div className="flex items-center justify-between mb-5 pb-4 border-b border-slate-100 flex-wrap gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-[#E5FE40] border border-black/15 flex items-center justify-center text-black font-black text-xl shadow-xs">
                *
              </div>
              <div>
                <h3 className="font-sans text-xl sm:text-2xl text-black font-black tracking-tight">
                  Daily Residence Quests
                </h3>
                <p className="text-xs text-slate-500 font-bold">Complete daily activities to boost standing XP and earn Blossom Gems</p>
              </div>
            </div>
            <span className="text-[11px] font-mono font-black text-black bg-slate-100 border border-black/10 px-3.5 py-1 rounded-full uppercase">
              Resets 00:00
            </span>
          </div>

          <div className="space-y-3">
            {quests.map((q) => (
              <div
                key={q.id}
                className={`p-4 rounded-2xl border-2 transition-all duration-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                  q.isClaimed
                    ? 'bg-slate-50 border-black/5 opacity-70'
                    : q.isCompleted
                    ? 'bg-[#E5FE40]/10 border-black/20 shadow-xs'
                    : 'bg-white border-black/10 hover:border-black/30'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 mt-0.5 border ${
                    q.isClaimed
                      ? 'bg-[#2CD776] border-black/15 text-black'
                      : q.isCompleted
                      ? 'bg-[#E5FE40] border-black/15 text-black'
                      : 'bg-slate-100 border-black/10 text-slate-500'
                  }`}>
                    {q.isClaimed ? (
                      <Check className="w-4 h-4 text-black stroke-[3]" />
                    ) : (
                      <Trophy className="w-4 h-4 stroke-[2.2]" />
                    )}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h4 className="text-sm font-black text-black">{q.title}</h4>
                      <span className="text-[10px] font-mono font-black text-black bg-[#E5FE40] px-2 py-0.5 rounded-full border border-black/15">
                        +{q.xp} XP
                      </span>
                      <span className="text-[10px] font-mono font-black text-black bg-[#74C5FD] px-2 py-0.5 rounded-full border border-black/15 flex items-center gap-1">
                        <Gem className="w-2.5 h-2.5 text-black fill-black" />
                        +{q.gems}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 mt-1 font-semibold">{q.desc}</p>
                  </div>
                </div>

                <div className="shrink-0 self-start sm:self-auto">
                  {q.isClaimed ? (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#2CD776] text-black text-xs font-black border border-black/15">
                      <CheckCircle2 className="w-3.5 h-3.5 stroke-[2.5]" />
                      Claimed
                    </span>
                  ) : q.isCompleted ? (
                    <button
                      onClick={() => claimQuest(q.id)}
                      className="px-4 py-2 rounded-full bg-[#E5FE40] hover:bg-[#d8f032] text-black text-xs font-black tracking-tight shadow-sm border border-black/15 active:scale-95 transition-all cursor-pointer flex items-center gap-1.5"
                    >
                      <Zap className="w-3.5 h-3.5 text-black fill-black" />
                      <span>Claim Reward</span>
                    </button>
                  ) : (
                    <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#74C5FD]/30 border border-black/10 text-black text-xs font-black">
                      <Clock className="w-3.5 h-3.5 stroke-[2.5]" />
                      In Progress
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Grand Dining Hall Timetable */}
        <div className="bg-white rounded-3xl border-2 border-black/10 p-5 sm:p-7 shadow-[0_8px_30px_rgba(0,0,0,0.03)]">
          <div className="flex items-center justify-between mb-5 pb-4 border-b border-slate-100 flex-wrap gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-[#74C5FD] border border-black/15 flex items-center justify-center text-black shadow-xs">
                <Utensils className="w-5 h-5 stroke-[2.5]" />
              </div>
              <div>
                <h3 className="font-sans text-xl sm:text-2xl text-black font-black tracking-tight">
                  Grand Dining Hall Timetable
                </h3>
                <p className="text-xs text-slate-500 font-bold">Daily nutritionist-curated meal menus with energy perks</p>
              </div>
            </div>
            <button
              onClick={() => setActiveTab('mess')}
              className="text-xs font-black text-black hover:bg-[#E5FE40] flex items-center gap-1 cursor-pointer transition-colors px-3.5 py-1.5 rounded-full bg-slate-100 border border-black/15"
            >
              <span>Full Menu</span>
              <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-4 rounded-2xl bg-white border-2 border-black/10">
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] font-black uppercase tracking-wider text-slate-600">
                  Breakfast · 07:30 – 10:00
                </span>
                <span className="text-[9px] font-black font-mono text-black bg-[#74C5FD] border border-black/15 px-2 py-0.5 rounded-full">
                  +20 Focus
                </span>
              </div>
              <p className="text-xs font-black text-black">Steamed Idli &amp; Berry Bowls</p>
              <p className="text-[11px] text-slate-500 mt-1 font-semibold">Fresh sambar, filter coffee &amp; fruit bowl.</p>
            </div>

            <div className="p-4 rounded-2xl bg-[#E5FE40]/10 border-2 border-black/15">
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] font-black uppercase tracking-wider text-black">
                  Lunch · 12:30 – 14:30 (Live)
                </span>
                <span className="text-[9px] font-black font-mono text-black bg-[#E5FE40] border border-black/15 px-2 py-0.5 rounded-full">
                  +40 Stamina
                </span>
              </div>
              <p className="text-xs font-black text-black">Basmati Jeera Rice &amp; Paneer</p>
              <p className="text-[11px] text-slate-600 mt-1 font-semibold">Dal makhani, ghee phulkas &amp; garden salad.</p>
            </div>

            <div className="p-4 rounded-2xl bg-white border-2 border-black/10">
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] font-black uppercase tracking-wider text-slate-600">
                  Dinner · 19:30 – 21:30
                </span>
                <span className="text-[9px] font-black font-mono text-black bg-[#F7A3D4] border border-black/15 px-2 py-0.5 rounded-full">
                  +50 HP Recovery
                </span>
              </div>
              <p className="text-xs font-black text-black">Kadai Veggies &amp; Phulkas</p>
              <p className="text-[11px] text-slate-500 mt-1 font-semibold">Corn palak, coastal curry &amp; saffron kheer.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Right Column (4 cols): Rewards Perk Shop & Wi-Fi */}
      <div className="lg:col-span-4 space-y-6">
        {/* Rewards Vault / Perks Shop */}
        <div className="bg-white rounded-3xl border-2 border-black/10 p-5 sm:p-6 shadow-[0_8px_30px_rgba(0,0,0,0.03)]">
          <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100 flex-wrap gap-2">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-[#F7A3D4] border border-black/15 flex items-center justify-center text-black font-black">
                <Gift className="w-4 h-4 stroke-[2.5]" />
              </div>
              <h4 className="font-sans text-lg text-black font-black">
                Rewards Vault
              </h4>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#74C5FD] border border-black/15 text-black text-xs font-black">
              <Gem className="w-3.5 h-3.5 text-black fill-black" />
              <span>{blossomGems} Gems</span>
            </div>
          </div>

          <div className="space-y-3">
            {perkShop.map((perk) => (
              <div
                key={perk.id}
                className="p-3.5 rounded-2xl bg-slate-50 border-2 border-black/10 flex flex-col justify-between gap-2.5 hover:border-black transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <h5 className="text-xs font-black text-black">{perk.name}</h5>
                    <span className="text-xs font-mono font-black text-black bg-[#74C5FD] px-2 py-0.5 rounded-full border border-black/15 flex items-center gap-1">
                      <Gem className="w-3 h-3 text-black" />
                      {perk.cost}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-600 mt-1 leading-snug font-semibold">{perk.desc}</p>
                </div>

                <button
                  onClick={() => redeemPerk(perk.name, perk.cost)}
                  className={`w-full py-2.5 rounded-full text-xs font-black tracking-tight transition-all duration-200 cursor-pointer border-2 ${
                    blossomGems >= perk.cost
                      ? 'bg-black hover:bg-slate-800 text-[#E5FE40] border-black shadow-xs active:scale-95'
                      : 'bg-slate-200 text-slate-400 border-transparent cursor-not-allowed opacity-60'
                  }`}
                >
                  {blossomGems >= perk.cost ? 'Unlock Perk ✦' : 'Need More Gems'}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Wi-Fi 5G Key Hotspot */}
        <div className="bg-white text-black rounded-3xl p-6 border-2 border-black/10 shadow-[0_8px_30px_rgba(0,0,0,0.03)] relative overflow-hidden">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[10px] font-black uppercase tracking-wider text-black bg-[#E5FE40] px-3 py-1 rounded-full border border-black/15 flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 fill-black text-black" />
              High-Speed 5G AP
            </span>
            <Wifi className="w-5 h-5 text-black stroke-[2.5]" />
          </div>
          <h4 className="font-sans text-xl font-black text-black">
            Suite 204 Hotspot
          </h4>
          <p className="text-xs text-slate-600 mt-1 font-semibold">Latency: 12ms · 340 Mbps symmetrical bandwidth.</p>

          <div className="mt-4 p-3.5 rounded-2xl bg-slate-50 border-2 border-black/10 flex items-center justify-between">
            <div>
              <p className="text-[10px] text-slate-500 uppercase font-mono font-bold">Keyphrase</p>
              <p className="text-xs font-mono font-black text-black tracking-wider">Blossom#Girls5G</p>
            </div>
            <button
              onClick={handleCopyWifi}
              className="px-4 py-2 rounded-full bg-[#E5FE40] hover:bg-[#d8f032] text-black text-xs font-black cursor-pointer active:scale-95 transition-all flex items-center gap-1.5 border border-black/15 shadow-2xs"
            >
              {copiedWifi ? (
                <>
                  <Check className="w-3.5 h-3.5 text-black stroke-[3]" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 stroke-[2.5]" />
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
