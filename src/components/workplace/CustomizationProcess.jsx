import React from 'react';
import { CheckCircle2 } from 'lucide-react';

const keyInfoCards = [
  {
    title: '01. Training Needs & Risk Gap Analysis',
    description:
      'We evaluate your organisation’s operational hazards, statutory obligations, and workforce skill gaps to establish measurable learning outcomes.',
    bullets: [
      'Review of site-specific hazards and incident records',
      'Alignment with UK Ofqual, IOSH, and local statutory frameworks',
      'Cohort competency benchmarking prior to enrolment',
    ],
  },
  {
    title: '02. Bespoke Curriculum & SOP Integration',
    description:
      'Our senior instructional leads tailor case studies, risk workshops, and assessment briefs around your internal Standard Operating Procedures.',
    bullets: [
      'Integration of company HSE & IT governance policies',
      'Sector-specific practical scenarios and simulations',
      'Modular scheduling built around shift rotations',
    ],
  },
  {
    title: '03. Chartered Practitioner-Led Delivery',
    description:
      'Programmes are delivered on-site at your premises, at our Islamabad facility, or via live virtual classrooms by approved lead tutors.',
    bullets: [
      'Interactive workshops led by industry-vetted practitioners',
      'Bilingual contextualisation for operational site teams where required',
      'Recorded virtual revision clinics and digital workbooks',
    ],
  },
  {
    title: '04. Assessment, Reporting & Certification',
    description:
      'Receive transparent management reporting on delegate attendance, assessment progress, and official awarding body certification.',
    bullets: [
      'Consolidated HR progress & attendance tracking reports',
      'SECP & FBR tax-compliant corporate invoicing (NTN/STRN)',
      'Verifiable certificates dispatched upon external moderation',
    ],
  },
];

export default function CustomizationProcess() {
  return (
    <section className="py-16 lg:py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <div className="w-10 h-0.5 bg-[#0F7BFF] rounded-full mb-3" />
          <span className="block text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#0098D4] mb-1.5">
            DELIVERY METHODOLOGY
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
            Key Information About Customised Workplace Training
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
            A structured four-stage project management framework engineered for measurable safety, technical compliance, and workforce retention.
          </p>
        </div>

        {/* Astutis 2x2 Soft Benefits Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {keyInfoCards.map((card, idx) => (
            <div
              key={idx}
              className="bg-[#F8FAFC] rounded-2xl border border-slate-200/80 p-7 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <div className="w-9 h-9 rounded-full bg-[#0F7BFF]/10 text-[#0F7BFF] flex items-center justify-center mb-4">
                  <CheckCircle2 className="w-5 h-5" />
                </div>

                <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 mb-3 leading-snug">
                  {card.title}
                </h3>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-5">
                  {card.description}
                </p>

                <ul className="space-y-2 border-t border-slate-200/80 pt-4 text-xs sm:text-sm text-slate-700">
                  {card.bullets.map((b, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0F7BFF] mt-2 shrink-0" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
