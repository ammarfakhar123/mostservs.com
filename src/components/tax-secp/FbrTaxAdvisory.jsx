import React from 'react';
import { CheckCircle2 } from 'lucide-react';

const fbrServices = [
  {
    code: '01',
    tag: 'IRIS Portal',
    title: 'National Tax Number (NTN) & Registration',
    desc: 'Registration of individual, AOP, and corporate NTN profiles on the FBR IRIS portal, including principal officer verification coordination.',
  },
  {
    code: '02',
    tag: 'Federal & Provincial',
    title: 'Sales Tax Registration (STRN) & Provincial Tax',
    desc: 'FBR Sales Tax registration alongside provincial service tax enrolment with PRA (Punjab), SRB (Sindh), KPRA (KPK), and BRA (Balochistan).',
  },
  {
    code: '03',
    tag: 'ATL Standing',
    title: 'Monthly & Annual Income Tax Filings',
    desc: 'Accurate return preparation for corporate entities and directors, maintaining Active Taxpayer List (ATL) compliance and reduced withholding rates.',
  },
  {
    code: '04',
    tag: 'Section 165',
    title: 'Withholding Tax (WHT) Statements',
    desc: 'Periodic compilation, reconciliation, and electronic filing of statutory withholding tax statements under the Income Tax Ordinance.',
  },
  {
    code: '05',
    tag: 'Compliance Defense',
    title: 'FBR Audit & Statutory Notice Representation',
    desc: 'Assisting organisations in compiling audit schedules, responding to statutory notices, and reconciling tax assessments.',
  },
  {
    code: '06',
    tag: 'Fiscal Relief',
    title: 'Tax Exemption & Reduction Certificates',
    desc: 'Facilitating applications for withholding tax exemption and reduced-rate certificates under applicable statutory clauses.',
  },
];

export default function FbrTaxAdvisory() {
  return (
    <section className="py-16 lg:py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <div className="w-10 h-0.5 bg-[#0F7BFF] rounded-full mb-3" />
          <span className="block text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#0098D4] mb-1.5">
            FEDERAL BOARD OF REVENUE (FBR) ADVISORY
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
            Key Information: Corporate Taxation &amp; Fiscal Compliance
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-slate-600">
            Structured tax counsel to minimise fiscal risk, preserve active FBR status, and ensure accurate statutory reporting.
          </p>
        </div>

        {/* Astutis 3-Column Soft Benefits Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {fbrServices.map((svc, idx) => (
            <div
              key={idx}
              className="bg-[#F8FAFC] rounded-2xl border border-slate-200/90 p-6 sm:p-7 flex flex-col justify-between hover:border-[#0F7BFF]/50 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="w-9 h-9 rounded-full bg-[#102A43] text-white flex items-center justify-center font-extrabold text-xs">
                    {svc.code}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#0F7BFF] uppercase tracking-wider">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {svc.tag}
                  </span>
                </div>
                <h3 className="text-base sm:text-lg font-extrabold text-slate-900 mb-2 leading-snug">
                  {svc.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {svc.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
