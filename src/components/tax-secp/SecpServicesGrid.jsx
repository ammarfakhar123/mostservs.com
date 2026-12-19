import React from 'react';
import { Check, ArrowRight } from 'lucide-react';
import hseBannerImg from '../../assets/pages/secp-company-registration.jpg';
import safetyInspectionImg from '../../assets/pages/secp-secretarial-changes.jpg';
import learningOnlineImg from '../../assets/pages/secp-annual-returns.jpg';
import dataScienceImg from '../../assets/pages/secp-capital-restructuring.jpg';

const secpServices = [
  {
    badge: 'Incorporation',
    pill: 'Pvt Ltd • SMC • LLP',
    tag: 'Entity Setup',
    title: 'Company Incorporation & Registration',
    image: hseBannerImg,
    desc: 'Name reservation, drafting Memorandum & Articles of Association, digital signature setup, and certificate of incorporation for Pvt Ltd, SMC, and LLPs.',
    details: [
      'Name reservation & availability search',
      'Memorandum & Articles of Association drafting',
      'Digital signature PIN & eZfile setup',
      'SECP Certificate of Incorporation',
    ],
    scope: 'Complete Incorporation',
  },
  {
    badge: 'Annual Filings',
    pill: 'Form A & Form 29',
    tag: 'Statutory Standing',
    title: 'Annual Statutory Return Filings',
    image: learningOnlineImg,
    desc: 'Timely preparation and digital e-filing of mandatory annual corporate returns to maintain active compliant standing with SECP.',
    details: [
      'Form A / Form B annual return submission',
      'Form 29 (Particulars of Directors & Officers)',
      'Statutory financial statements e-filing',
      'Avoidance of late filing penalties',
    ],
    scope: 'Annual Compliance',
  },
  {
    badge: 'Secretarial',
    pill: 'Companies Act 2017',
    tag: 'Corporate Changes',
    title: 'Corporate Secretarial Modifications',
    image: safetyInspectionImg,
    desc: 'Handling formal organisational updates, director appointments or resignations, registered office transfers, and share transfers.',
    details: [
      'Appointment / Resignation of Directors',
      'Transfer & allotment of company shares',
      'Registered office address modification',
      'Alteration of Memorandum Object Clause',
    ],
    scope: 'Board & Registry Updates',
  },
  {
    badge: 'Equity & Capital',
    pill: 'Shareholder Records',
    tag: 'Restructuring',
    title: 'Capital Restructuring & Shareholder Changes',
    image: dataScienceImg,
    desc: 'Structured advisory for increasing authorised and paid-up share capital, drafting special resolutions, and updating official SECP ledgers.',
    details: [
      'Authorised share capital enhancement',
      'Paid-up capital filings & statutory forms',
      'Issuance of formal share certificates',
      'Special board resolution documentation',
    ],
    scope: 'Equity Governance',
  },
];

export default function SecpServicesGrid() {
  return (
    <section id="secp-services" className="py-16 lg:py-20 bg-[#F8FAFC] border-b border-slate-200 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10">
          <div className="w-10 h-0.5 bg-[#0F7BFF] rounded-full mb-3" />
          <span className="block text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#0098D4] mb-1.5">
            SECURITIES &amp; EXCHANGE COMMISSION OF PAKISTAN
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            SECP Corporate Legal &amp; Secretarial Services
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600">
            Professional representation ensuring your company complies with the Companies Act 2017 and SECP governance mandates.
          </p>
        </div>

        {/* Astutis Catalogue Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {secpServices.map((svc, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl border border-slate-200/90 border-b-4 border-b-[#F59E0B] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden group hover:-translate-y-1"
            >
              <div>
                <div className="relative h-48 w-full overflow-hidden bg-slate-100">
                  <img
                    src={svc.image}
                    alt={svc.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 filter contrast-105 saturate-105"
                  />
                  <div
                    className="absolute -bottom-1 -right-1 w-24 h-24 rounded-tl-full opacity-90 pointer-events-none"
                    style={{
                      background:
                        'radial-gradient(circle at bottom right, #F97316 0%, #EA580C 60%, transparent 70%)',
                    }}
                  />
                  <div className="absolute top-3.5 left-3.5">
                    <span className="px-3 py-1 rounded-full bg-[#102A43] text-white text-[10px] font-bold uppercase tracking-wider shadow-sm">
                      {svc.badge}
                    </span>
                  </div>
                  <div className="absolute bottom-3.5 left-3.5">
                    <span className="px-2.5 py-1 rounded-md bg-white/95 text-slate-900 text-[10px] font-bold shadow-xs">
                      {svc.pill}
                    </span>
                  </div>
                </div>

                <div className="p-6 sm:p-7">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#0F7BFF] mb-1.5">
                    {svc.tag}
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-[#0F7BFF] transition-colors mb-2 leading-snug">
                    {svc.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-5">
                    {svc.desc}
                  </p>

                  <ul className="space-y-2 border-t border-slate-100 pt-4 text-xs sm:text-sm text-slate-700">
                    {svc.details.map((item, dIdx) => (
                      <li key={dIdx} className="flex items-center gap-2.5">
                        <Check className="w-4 h-4 text-[#0098D4] shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="px-6 sm:px-7 py-4 border-t border-slate-100 flex items-center justify-between gap-3">
                <div>
                  <span className="block text-[10px] text-slate-400 uppercase tracking-wider font-bold">
                    ADVISORY SCOPE
                  </span>
                  <span className="text-xs sm:text-sm font-extrabold text-slate-900">
                    {svc.scope}
                  </span>
                </div>

                <a
                  href="#corporate-form"
                  className="px-4 py-2 rounded-full border-2 border-slate-300 hover:border-[#0F7BFF] hover:bg-[#0F7BFF] text-slate-800 hover:text-white text-xs font-bold transition-all inline-flex items-center gap-1.5"
                >
                  <span>Enquire</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
