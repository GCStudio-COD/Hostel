'use client';

import React from 'react';
import { Utensils, Sparkles, CheckCircle2, Zap } from 'lucide-react';

export function MessTab() {
  return (
    <div className="space-y-6">
      <div className="bg-white/80 backdrop-blur-xl rounded-3xl border border-white/80 p-6 sm:p-8 md:p-10 shadow-[0_8px_30px_rgba(31,38,135,0.05)]">
        <div className="mb-6 pb-6 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-amber-700 bg-amber-50 border border-amber-200/70 px-3 py-1 rounded-full inline-flex items-center gap-1.5 shadow-2xs">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              Tavern Nutrition &amp; Menus
            </span>
            <h2 className="font-sans text-2xl sm:text-3xl text-slate-900 font-extrabold mt-2">
              The Grand Dining Hall Daily Feast
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1 font-medium">
              Prepared daily with fresh organic farm produce, cold-pressed smoothies &amp; wholesome energy perks.
            </p>
          </div>
          <span className="px-3.5 py-1.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200 self-start sm:self-auto flex items-center gap-1.5 shadow-2xs font-mono">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            <span>FSSAI Grade A+ Certified</span>
          </span>
        </div>

        {/* 4 Daily Meals in Clean Frosted Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              meal: 'Morning Focus Feast',
              time: '07:30 – 10:00',
              buff: '+20 Focus',
              badge: 'bg-cyan-50 text-cyan-700 border-cyan-200',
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
              badge: 'bg-amber-50 text-amber-700 border-amber-200',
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
              badge: 'bg-purple-50 text-purple-700 border-purple-200',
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
              badge: 'bg-pink-50 text-pink-700 border-pink-200',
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
              className="p-5 rounded-2xl bg-slate-50/70 border border-slate-200/70 flex flex-col justify-between hover:border-slate-300 transition-colors shadow-2xs"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full inline-block border ${mealItem.badge}`}>
                    {mealItem.time}
                  </span>
                  <span className="text-[10px] font-mono font-bold text-slate-700 bg-white px-2 py-0.5 rounded border border-slate-200 flex items-center gap-1 shadow-2xs">
                    <Zap className="w-2.5 h-2.5 text-amber-500 fill-amber-500" />
                    {mealItem.buff}
                  </span>
                </div>
                <h3 className="font-sans text-base text-slate-900 font-bold mb-3">
                  {mealItem.meal}
                </h3>
                <ul className="space-y-2 text-xs text-slate-600 font-medium">
                  {mealItem.menu.map((dish, dIdx) => (
                    <li key={dIdx} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-1.5 shrink-0" />
                      <span className="leading-relaxed">{dish}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-200/60 text-[10px] text-emerald-700 font-mono font-bold flex items-center justify-between">
                <span>Inspected Fresh</span>
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
