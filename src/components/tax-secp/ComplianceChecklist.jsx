import React from 'react';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { siteConfig } from '../../data/siteConfig';

export default function ComplianceChecklist() {
  return (
    <section className="py-16 lg:py-20 bg-[#0B1120] text-white border-b border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Dark Navy Statutory Calendar */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <div className="w-10 h-0.5 bg-[#0F7BFF] rounded-full mb-3" />
              <span className="block text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#0098D4] mb-1.5">
                CORPORATE GOVERNANCE GUIDE
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-tight">
                Annual Statutory Compliance Calendar
              </h2>
            </div>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Every registered Private Limited (Pvt Ltd) entity in Pakistan must maintain timely statutory filings to avoid late penalties, ATL suspension, and registrar notices.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
              <div className="p-4 rounded-xl bg-white/[0.05] border border-white/10 flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#0098D4] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block mb-0.5">Annual General Meeting (AGM):</strong>
                  <span className="text-slate-300">Conducted within 120 days from the close of the financial year.</span>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-white/[0.05] border border-white/10 flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#0098D4] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block mb-0.5">Form A / Annual Return Filing:</strong>
                  <span className="text-slate-300">Filed within 30 days of the AGM via the SECP e-services portal.</span>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-white/[0.05] border border-white/10 flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#0098D4] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block mb-0.5">Corporate Income Tax Return:</strong>
                  <span className="text-slate-300">Mandatory annual return filed by December 31st each fiscal year.</span>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-white/[0.05] border border-white/10 flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#0098D4] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block mb-0.5">Monthly Sales Tax Returns:</strong>
                  <span className="text-slate-300">Submitted between the 15th and 18th of each following month.</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Astutis Floating White Retainer Card */}
          <div className="lg:col-span-5">
            <div className="bg-white text-slate-900 rounded-2xl p-7 sm:p-8 shadow-2xl border border-slate-200">
              <div className="w-10 h-0.5 bg-[#0F7BFF] rounded-full mb-3" />
              <h3 className="text-xl font-extrabold text-slate-900 mb-3">
                Annual Retainer &amp; Filing Support
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-5">
                Delegate your ongoing corporate secretarial and FBR filings to our Islamabad compliance desk with predictable annual or monthly retainer coverage:
              </p>

              <div className="space-y-3 text-xs sm:text-sm text-slate-700 mb-7">
                <div>
                  <strong className="text-slate-900">New Incorporations</strong> — Fast-track name reservation, MOA/AOA drafting, SECP registration, and corporate NTN setup.
                </div>
                <div>
                  <strong className="text-slate-900">Active Companies</strong> — Full calendar tracking for Form A, Form 29, withholding statements, and annual tax returns.
                </div>
              </div>

              <a
                href={siteConfig.getWhatsAppInquiryLink('SECP & Tax Retainer')}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-6 rounded-full bg-gradient-to-r from-[#0098D4] to-[#0F7BFF] hover:from-[#0085BA] hover:to-[#0066EB] text-white text-xs sm:text-sm font-bold shadow-md transition-all"
              >
                <span>Engage Corporate Retainer</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
