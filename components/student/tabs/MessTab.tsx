'use client';

import React from 'react';
import { Sparkles, CheckCircle2, Zap } from 'lucide-react';

export function MessTab() {
  return (
    <div className="space-y-6">
      <div className="bg-white rounded-[22px] border border-[#EEDDE3] p-5 sm:p-7 shadow-[0_1px_3px_rgba(136,24,68,0.04)]">
        <div className="mb-6 pb-5 border-b border-[#F4E8EC] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#9A5B13] bg-[#FDF3E3] border border-[#F6DFB8] px-3 py-1 rounded-full inline-flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              Tavern Nutrition &amp; Menus
            </span>
            <h2 className="font-sans text-xl sm:text-2xl text-[#1E141A] font-bold mt-2">
              The Grand Dining Hall Daily Feast
            </h2>
            <p className="text-xs sm:text-sm text-[#6E5A63] mt-1">
              Prepared daily with fresh organic farm produce, cold-pressed smoothies &amp; wholesome
              energy perks.
            </p>
          </div>
          <span className="px-3.5 py-1.5 rounded-full bg-[#E5F7EC] text-[#1D7A47] text-xs font-semibold border border-[#C5EBD4] self-start sm:self-auto inline-flex items-center gap-1.5 font-mono">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>FSSAI Grade A+ Certified</span>
          </span>
        </div>

        {/* 4 Daily Meals in Soft Rose Sub-Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              meal: 'Morning Focus Feast',
              time: '07:30 – 10:00',
              buff: '+20 Focus',
              badge: 'bg-white text-[#881844] border-[#EEDDE3]',
              menu: [
                'Steamed Rava Idli & Crisp Medu Vada',
                'Oatmeal Porridge with Wild Berries & Chia',
                'Free-Range Omelettes & Boiled Eggs',
                'Filter Coffee & Herbal Infusions',
              ],
            },
            {
              meal: 'High-Stamina Lunch',
              time: '12:30 – 14:30',
              buff: '+40 Stamina',
              badge: 'bg-[#FDF3E3] text-[#9A5B13] border-[#F6DFB8]',
              menu: [
                'Steamed Royal Basmati & Dal Tadka',
                'Paneer Makhani & Seasonal Veg Korma',
                'Fresh Ghee Phulkas & Steamed Broccoli',
                'Spiced Chilled Chaas & Greek Salad',
              ],
            },
            {
              meal: 'Tavern Tea & Snacks',
              time: '17:00 – 18:30',
              buff: '+30 Agility',
              badge: 'bg-[#EFE9FD] text-[#5B3FD3] border-[#DFD4FA]',
              menu: [
                'Hot Ginger Masala Chai & Peach Iced Tea',
                'Corn Cheese Balls & Baked Veg Puffs',
                'Crispy Nachos with Salsa Dip & Cookies',
                'Seasonal Fruit Bowls & Roasted Makhana',
              ],
            },
            {
              meal: 'Evening Banquet & Sweets',
              time: '19:30 – 21:30',
              buff: '+50 HP Recovery',
              badge: 'bg-[#E5F7EC] text-[#1D7A47] border-[#C5EBD4]',
              menu: [
                'Hyderabadi Veg Dum Biryani / Coastal Curry',
                'Tawa Rotis, Yellow Moong Dal & Raita',
                'Crispy Fryums & Mint Cilantro Dip',
                'Warm Gulab Jamun & Saffron Rice Kheer',
              ],
            },
          ].map((mealItem, idx) => (
            <div
              key={idx}
              className="p-5 rounded-2xl bg-[#FDF2F5] border border-[#F3E2E8] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2.5 flex-wrap">
                  <span
                    className={`text-[10px] font-mono font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full inline-block border ${mealItem.badge}`}
                  >
                    {mealItem.time}
                  </span>
                  <span className="text-[10px] font-mono font-semibold text-[#5B3FD3] bg-[#EFE9FD] px-2 py-0.5 rounded-full inline-flex items-center gap-1">
                    <Zap className="w-2.5 h-2.5" />
                    {mealItem.buff}
                  </span>
                </div>
                <h3 className="font-sans text-base text-[#1E141A] font-bold mb-3">
                  {mealItem.meal}
                </h3>
                <ul className="space-y-2 text-xs text-[#6E5A63]">
                  {mealItem.menu.map((dish, dIdx) => (
                    <li key={dIdx} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#881844] mt-1.5 shrink-0" />
                      <span className="leading-relaxed">{dish}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-4 pt-3 border-t border-[#EEDDE3] text-[10px] text-[#1D7A47] font-mono font-semibold flex items-center justify-between">
                <span>Inspected Fresh</span>
                <CheckCircle2 className="w-3.5 h-3.5" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
