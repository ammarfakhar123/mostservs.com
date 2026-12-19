import React from 'react';
import { Shield, Sparkles, BookOpen, Users } from 'lucide-react';

const values = [
  {
    icon: Shield,
    title: 'Academic & Moral Integrity',
    desc: 'Uncompromising adherence to authentic assessment, anti-plagiarism protocols, and transparent verification without shortcuts.',
  },
  {
    icon: Sparkles,
    title: 'Practitioner Excellence',
    desc: 'Instruction led by seasoned industry consultants and chartered practitioners with real-world sector experience.',
  },
  {
    icon: BookOpen,
    title: 'Flexible Accessibility',
    desc: 'Digital learning portals, evening virtual cohorts, and on-site workshops tailored for working professionals and shift leads.',
  },
  {
    icon: Users,
    title: 'Learner-Centric Mentorship',
    desc: 'From admissions eligibility counselling to draft portfolio feedback and certification, our advisors support every learner.',
  },
];

export default function CoreValues() {
  return (
    <section className="py-16 lg:py-20 bg-[#0B1120] text-white border-b border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <div className="w-10 h-0.5 bg-[#0F7BFF] rounded-full mb-3" />
          <span className="block text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#0098D4] mb-1.5">
            WHY MOST SERVICES
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
            Trusted by Thousands: Our Core Values
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-slate-300 leading-relaxed">
            The institutional commitments that define every qualification cohort, audit engagement, and corporate partnership at MOST Services.
          </p>
        </div>

        {/* Astutis 4-Column Vertical-Hairline Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0">
          {values.map((v, idx) => {
            const Icon = v.icon;
            return (
              <div
                key={idx}
                className={`space-y-3 ${
                  idx < values.length - 1 ? 'lg:pr-6 lg:border-r lg:border-white/15' : ''
                } ${idx > 0 ? 'lg:pl-6' : ''}`}
              >
                <Icon className="w-6 h-6 text-[#0098D4]" />
                <h3 className="text-base sm:text-lg font-extrabold text-white leading-snug">
                  {v.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {v.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
