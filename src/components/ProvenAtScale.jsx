import React from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, Monitor, Globe, Trophy, ArrowRight, ShieldCheck, Check } from 'lucide-react';
import { AnimatedCounter, RevealOnScroll } from './animation';

const statsData = [
  {
    id: 'learners',
    icon: GraduationCap,
    iconColor: 'text-[#0098D4]',
    iconBg: 'bg-[#0098D4]/10',
    target: 30,
    suffix: 'K',
    title: 'Qualified Learners',
    description: 'Work with one of the leading HSE training providers in the world.',
    indexLabel: 'Pass benchmark',
    indexValue: '92%',
    progressPercent: 92,
  },
  {
    id: 'online-learners',
    icon: Monitor,
    iconColor: 'text-[#0F7BFF]',
    iconBg: 'bg-[#0F7BFF]/10',
    target: 5,
    suffix: 'K',
    title: 'Online Learners',
    description: 'We understand how people learn best, and how to remove traditional barriers to learning.',
    indexLabel: 'Digital completion',
    indexValue: '95%',
    progressPercent: 95,
  },
  {
    id: 'countries',
    icon: Globe,
    iconColor: 'text-[#0098D4]',
    iconBg: 'bg-[#0098D4]/10',
    target: 30,
    suffix: '',
    title: 'Active Countries',
    description: 'We have a vibrant international learning community, and deliver services around the world.',
    indexLabel: 'Global presence',
    indexValue: '78%',
    progressPercent: 78,
  },
  {
    id: 'satisfaction',
    icon: Trophy,
    iconColor: 'text-[#F59E0B]',
    iconBg: 'bg-[#F59E0B]/10',
    target: 98,
    decimals: 0,
    suffix: '%',
    title: 'Customer Satisfaction',
    description: 'We take pride in delivering quality services with complete reassurance for customers.',
    indexLabel: 'Satisfaction score',
    indexValue: '98%',
    progressPercent: 98,
  },
];

export default function ProvenAtScale({ onOpenEnquiry }) {
  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header with Title and "View our impact report" button */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="space-y-3">
            <span className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#0098D4]">
              BY THE NUMBERS
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#070E1A]">
              Proven at Scale
            </h2>
            <p className="text-sm sm:text-base text-slate-600 max-w-2xl">
              Over 15 years of measurable impact — for individuals, teams, and entire organisations across every major industry.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onOpenEnquiry && onOpenEnquiry('Impact Report & Scale Statistics')}
            className="px-5 py-2.5 rounded-xl bg-[#070E1A] hover:bg-slate-900 text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2 self-start sm:self-auto shrink-0 transition-all hover:scale-102 cursor-pointer"
          >
            <span>View our impact report</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* 4 Dark Metric Cards Grid (Original Layout) with Image 2 Content */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {statsData.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <RevealOnScroll
                key={stat.id}
                delay={idx * 80}
                animation="fade-up"
                className="h-full"
              >
                <div className="rounded-3xl bg-[#070E1A] p-6 sm:p-7 border border-slate-800 flex flex-col justify-between h-full hover:border-slate-700 transition-colors">
                  <div>
                    {/* Top: Icon + Since 2009 pill */}
                    <div className="flex items-center justify-between mb-8">
                      <div
                        className={`w-11 h-11 rounded-2xl ${stat.iconBg} ${stat.iconColor} flex items-center justify-center border border-white/5`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>

                      <span className="px-3 py-1 rounded-lg bg-white/5 border border-white/10 text-slate-400 text-[11px] font-semibold">
                        Since 2009
                      </span>
                    </div>

                    {/* Big Animated Number */}
                    <div className="flex items-baseline mb-2">
                      <span className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
                        <AnimatedCounter
                          target={stat.target}
                          decimals={stat.decimals || 0}
                          suffix={stat.suffix}
                        />
                      </span>
                    </div>

                    <h4 className="text-base font-bold text-white mb-1.5">
                      {stat.title}
                    </h4>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      {stat.description}
                    </p>
                  </div>
                </div>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}
