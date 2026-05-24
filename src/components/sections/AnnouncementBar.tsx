"use client";

import { Sparkles } from "lucide-react";

export default function AnnouncementBar() {
  const items = [
    "🏆 No. 1 Tech Hub in Dudahi",
    "💎 Premium Quality Items",
    "⚡ Best Offers & Discounts",
    "❤️ 100% Happy Customers",
    "⭐ Top Brand Products",
  ];

  return (
    <div className="relative z-50 w-full overflow-hidden bg-gradient-to-r from-accent-blue/5 to-accent-purple/5 py-2.5 backdrop-blur-md border-b border-[#0EA5E9]/10">
      <div className="flex w-max animate-marquee whitespace-nowrap gap-16 items-center px-4 font-sans text-xs font-semibold uppercase tracking-wider text-slate-700">
        {/* Ticker Set 1 */}
        {items.map((item, index) => (
          <div key={`item-1-${index}`} className="flex items-center gap-2">
            <span>{item}</span>
            <Sparkles className="h-3 w-3 text-accent-purple animate-pulse-slow ml-8" />
          </div>
        ))}
        {/* Ticker Set 2 */}
        {items.map((item, index) => (
          <div key={`item-2-${index}`} className="flex items-center gap-2">
            <span>{item}</span>
            <Sparkles className="h-3 w-3 text-accent-purple animate-pulse-slow ml-8" />
          </div>
        ))}
      </div>
    </div>
  );
}
