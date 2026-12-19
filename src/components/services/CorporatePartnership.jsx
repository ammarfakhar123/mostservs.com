import React from 'react';
import { Handshake, CheckCircle2, ArrowRight } from 'lucide-react';
import { siteConfig } from '../../data/siteConfig';

export default function CorporatePartnership() {
  return (
    <section className="py-16 lg:py-20 bg-[#0B1120] text-white border-b border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Dark Navy Institutional Narrative */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <div className="w-10 h-0.5 bg-[#0F7BFF] rounded-full mb-3" />
              <span className="block text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#0098D4] mb-1.5">
                WORKING IN PARTNERSHIP
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-tight">
                A Trusted Partner for Enterprises &amp; Educational Institutes
              </h2>
            </div>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              We collaborate with corporate employers, engineering contractors, industrial facilities, and academic academies to raise professional competency benchmarks and maintain rigorous regulatory compliance.
            </p>

            <div className="space-y-3.5 pt-1 text-xs sm:text-sm text-slate-300">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#0098D4] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-white">Approved Centre Status:</strong> Direct delivery aligned with UK Ofqual-regulated awarding bodies and chartered safety institutes.
                </span>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#0098D4] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-white">Tailored Corporate MOUs:</strong> Scalable annual frameworks for continuous staff development and preferential enterprise cohort rates.
                </span>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#0098D4] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-white">End-to-End Governance:</strong> Transparent statutory tax invoicing, delegate tracking, and independently verifiable credentials.
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Astutis Floating White Partnership Card */}
          <div className="lg:col-span-5">
            <div className="bg-white text-slate-900 rounded-2xl p-7 sm:p-8 shadow-2xl border border-slate-200">
              <div className="w-10 h-0.5 bg-[#0F7BFF] rounded-full mb-3" />
              <div className="flex items-center gap-3 mb-4">
                <div className="w-11 h-11 rounded-xl bg-blue-50 text-[#0F7BFF] flex items-center justify-center border border-blue-100">
                  <Handshake className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-extrabold text-slate-900">Partner with MOST Services</h3>
                  <p className="text-xs text-slate-500">Institutional &amp; Corporate Alliances</p>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-5">
                Whether you represent an academic institute seeking regulated progression pathways or a corporate employer upskilling technical teams, our Islamabad desk is ready to assist.
              </p>

              <div className="border-t border-slate-100 pt-4 space-y-2.5 text-xs text-slate-700 mb-6">
                <div className="flex justify-between py-0.5 gap-2">
                  <span className="text-slate-500">Headquarters:</span>
                  <span className="font-semibold text-slate-900 text-right">Twin City Plaza, I-8 Markaz, Islamabad</span>
                </div>
                <div className="flex justify-between py-0.5 gap-2">
                  <span className="text-slate-500">Advisory Phone:</span>
                  <span className="font-semibold text-slate-900">{siteConfig.phoneDisplay}</span>
                </div>
                <div className="flex justify-between py-0.5 gap-2">
                  <span className="text-slate-500">Partnerships Email:</span>
                  <span className="font-semibold text-[#0F7BFF]">{siteConfig.email}</span>
                </div>
              </div>

              <a
                href={siteConfig.getWhatsAppInquiryLink('Corporate Partnership')}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-6 rounded-full bg-gradient-to-r from-[#0098D4] to-[#0F7BFF] hover:from-[#0085BA] hover:to-[#0066EB] text-white font-bold text-xs sm:text-sm shadow-md transition-all"
              >
                <span>Initiate Partnership Discussion</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
