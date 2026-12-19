import React from 'react';
import { ShieldCheck, FileCheck2, AlertCircle } from 'lucide-react';
import { siteConfig } from '../../data/siteConfig';

export default function FraudAlertNotice() {
  return (
    <section className="py-16 lg:py-20 bg-[#0B1120] text-white border-b border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10">
          <div className="w-10 h-0.5 bg-[#0F7BFF] rounded-full mb-3" />
          <span className="block text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#0098D4] mb-1.5">
            ACADEMIC INTEGRITY &amp; PUBLIC ADVISORY
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
            Protecting Learners Against Unaccredited Credentials
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
            MOST Services Pvt Ltd upholds strict assessment and moderation standards. We advise learners and corporate HR teams to remain vigilant against unauthorised agents offering unverified or &ldquo;instant&rdquo; certificates without formal assessment.
          </p>
        </div>

        {/* 3 Vertical-Hairline Integrity Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-0 pt-2">
          <div className="md:pr-8 md:border-r md:border-white/15 space-y-3">
            <FileCheck2 className="w-6 h-6 text-[#0098D4]" />
            <h3 className="text-base font-extrabold text-white">Zero Instant Diplomas</h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Every genuine UK Ofqual and international qualification requires documented study, criteria-mapped assessments, and external quality assurance moderation.
            </p>
          </div>

          <div className="md:px-8 md:border-r md:border-white/15 space-y-3">
            <ShieldCheck className="w-6 h-6 text-[#0098D4]" />
            <h3 className="text-base font-extrabold text-white">Approved Centre Verification</h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Prospective candidates and corporate sponsors should always verify approved centre authorisation and official fee schedules before enrolment.
            </p>
          </div>

          <div className="md:pl-8 space-y-3">
            <AlertCircle className="w-6 h-6 text-amber-400" />
            <h3 className="text-base font-extrabold text-white">Report Suspicious Claims</h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              If you encounter suspected counterfeit documentation or unauthorised use of MOST Services credentials, report directly to{' '}
              <a href={`mailto:${siteConfig.email}`} className="text-[#0098D4] font-semibold hover:underline">
                {siteConfig.email}
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
