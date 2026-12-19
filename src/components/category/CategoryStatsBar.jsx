import React from 'react';
import { Award, ShieldCheck, CheckCircle2, Headphones } from 'lucide-react';

const trustHighlights = [
  {
    icon: CheckCircle2,
    title: '98.4% Pass Rate',
    subtitle: 'Verified learner outcomes',
    iconBg: 'bg-[#0098D4]/10 text-[#0098D4]',
  },
  {
    icon: ShieldCheck,
    title: 'No Hidden Fees',
    subtitle: 'Transparent all-in pricing',
    iconBg: 'bg-[#0F7BFF]/10 text-[#0F7BFF]',
  },
  {
    icon: Award,
    title: 'UK Ofqual Regulated',
    subtitle: 'Globally recognised awards',
    iconBg: 'bg-amber-500/10 text-amber-600',
  },
  {
    icon: Headphones,
    title: 'Dedicated Tutor Support',
    subtitle: 'Expert practitioner guidance',
    iconBg: 'bg-emerald-500/10 text-emerald-600',
  },
];

export default function CategoryStatsBar() {
  return (
    <section className="bg-gradient-to-r from-slate-50 via-[#F2F9FF] to-slate-50 border-y border-slate-200/70 py-5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {trustHighlights.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex items-center gap-3.5 bg-white rounded-2xl px-4 py-3.5 border border-slate-200/70 shadow-[0_4px_14px_rgba(7,14,26,0.03)] hover:border-[#0098D4]/40 hover:shadow-[0_8px_22px_rgba(0,152,212,0.09)] transition-all duration-200"
              >
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${item.iconBg}`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs sm:text-[13px] font-extrabold text-[#070E1A] leading-tight">
                    {item.title}
                  </div>
                  <div className="text-[11px] text-slate-500 font-medium mt-0.5 truncate">
                    {item.subtitle}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
