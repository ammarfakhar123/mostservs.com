import React from 'react';
import { Wallet, UserCheck, LayoutGrid, Settings, ArrowRight } from 'lucide-react';

const benefits = [
  {
    icon: Wallet,
    text: 'Cost and time saving benefits for larger cohorts of operational staff.',
  },
  {
    icon: UserCheck,
    text: 'Your own dedicated corporate account lead to organise all aspects of training.',
  },
  {
    icon: LayoutGrid,
    text: 'Relevant case studies and SOPs tailored directly to your site risk profile.',
  },
  {
    icon: Settings,
    text: 'Choice and convenience of delivery formats around active production shifts.',
  },
];

export default function EnterpriseBenefits({ onOpenEnquiry }) {
  return (
    <section className="py-16 lg:py-20 bg-[#0B1120] text-white border-b border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Astutis Workforce Narrative & 4 Vertical-Hairline Pillars */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <div className="w-10 h-0.5 bg-[#0F7BFF] rounded-full mb-3" />
              <span className="block text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#0098D4] mb-1.5">
                WORKPLACE TRAINING
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-tight">
                Accredited Qualifications &amp; Training for Your Workforce
              </h2>
            </div>

            <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
              <strong className="text-white">Develop your people for a safer, higher-performing organisation.</strong>{' '}
              By applying the competencies gained from regulated HSE, Cyber Security, and IT qualifications, your teams contribute directly to maintaining statutory compliance and operational resilience.
            </p>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Our enterprise programmes are trusted across Pakistan and international industrial sectors. We offer flexible corporate formats — including live virtual classrooms, online self-paced modules, and on-site delivery at premises of your choice on dates that suit your operations.
            </p>

            <div className="pt-4">
              <div className="w-10 h-0.5 bg-[#0F7BFF] rounded-full mb-3" />
              <h3 className="text-lg sm:text-xl font-extrabold text-white mb-6">
                Benefits Of Staff Training At Your Organisation
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0">
                {benefits.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={idx}
                      className={`space-y-3 ${
                        idx < benefits.length - 1
                          ? 'lg:pr-5 lg:border-r lg:border-white/15'
                          : ''
                      } ${idx > 0 ? 'lg:pl-5' : ''}`}
                    >
                      <Icon className="w-6 h-6 text-[#0098D4]" />
                      <p className="text-xs text-slate-300 leading-relaxed">
                        {item.text}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Astutis Floating White Delivery Options Card */}
          <div className="lg:col-span-5">
            <div className="bg-white text-slate-900 rounded-2xl p-7 sm:p-8 shadow-2xl border border-slate-200">
              <div className="w-10 h-0.5 bg-[#0F7BFF] rounded-full mb-3" />
              <h3 className="text-xl font-extrabold text-slate-900 leading-snug mb-3">
                What&apos;s The Best Way For My Staff To Learn?
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-5">
                Dependent on staff availability, site locations, budget, and operational schedules, choose from our flexible delivery modes:
              </p>

              <div className="space-y-4 text-xs sm:text-sm text-slate-700 mb-7">
                <div>
                  <strong className="text-slate-900 font-bold">Online</strong> — Our structured digital learning portal allows staff to progress around active work commitments with full tutor feedback.
                </div>
                <div>
                  <strong className="text-slate-900 font-bold">On-Site Classroom</strong> — Expert practitioner-led workshops hosted directly at your company premises anywhere in Pakistan or at our Islamabad centre.
                </div>
                <div>
                  <strong className="text-slate-900 font-bold">Live Virtual</strong> — Interactive online cohort sessions delivering live tutor engagement without travel overheads or downtime.
                </div>
              </div>

              <a
                href="#corporate-form"
                onClick={(e) => {
                  if (!document.getElementById('corporate-form') && onOpenEnquiry) {
                    e.preventDefault();
                    onOpenEnquiry('Corporate Workforce Training');
                  }
                }}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#0098D4] to-[#0F7BFF] hover:from-[#0085BA] hover:to-[#0066EB] text-white text-xs font-bold shadow-md transition-all"
              >
                <span>Enquire Workplace Training</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
