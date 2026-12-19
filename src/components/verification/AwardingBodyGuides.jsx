import React from 'react';
import { CheckCircle2 } from 'lucide-react';

const awardingBodies = [
  {
    name: 'OTHM Qualifications (UK)',
    badge: 'Ofqual Regulated',
    desc: 'All official OTHM certificates feature a verifiable QR code, security watermark, and unique learner identification number regulated by Ofqual in England.',
    steps: [
      'Locate the QR Code printed on the lower left of your parchment certificate.',
      'Scan the QR code with any smartphone camera to open the official OTHM verification ledger.',
      'Institutional verifiers may also email info@othm.org.uk quoting the candidate Learner ID.',
    ],
  },
  {
    name: 'IOSH (Institution of Occupational Safety & Health)',
    badge: 'Chartered HSE Body',
    desc: 'IOSH certificates for Managing Safely and Working Safely carry a unique certificate serial code and approved training provider reference.',
    steps: [
      'Contact the IOSH Training Operations team with the certificate holder name and serial number.',
      'Employers can request direct confirmation of certificate authenticity through IOSH member services.',
    ],
  },
  {
    name: 'AOSH Awarding Body',
    badge: 'International HSE',
    desc: 'AOSH credentials can be validated through their centralised international candidate registry using the printed certificate serial number.',
    steps: [
      'Access the official AOSH online verification portal.',
      'Enter the Certificate Number and Student Registration Code as printed on the award.',
      'Confirm matching candidate name, qualification title, and award date.',
    ],
  },
  {
    name: 'ICTQual AB',
    badge: 'Vocational Competency',
    desc: 'ICTQual parchment certificates and transcripts include unique verification seals and PIN codes for industrial and commercial employers.',
    steps: [
      'Open the ICTQual online credential search utility.',
      'Enter the Candidate Roll Number and Verification PIN.',
      'Review the electronic verification status report.',
    ],
  },
];

export default function AwardingBodyGuides() {
  return (
    <section id="awarding-bodies" className="py-16 lg:py-20 bg-white border-b border-slate-200 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <div className="w-10 h-0.5 bg-[#0F7BFF] rounded-full mb-3" />
          <span className="block text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#0098D4] mb-1.5">
            DIRECT VERIFICATION PORTALS
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
            Key Information: Verify Directly with Awarding Bodies
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-slate-600">
            Regulated qualifications offer full independent transparency. Follow the steps below for direct third-party validation.
          </p>
        </div>

        {/* Astutis 2x2 Soft Benefits Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {awardingBodies.map((body, idx) => (
            <div
              key={idx}
              className="bg-[#F8FAFC] rounded-2xl border border-slate-200/80 p-7 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className="w-9 h-9 rounded-full bg-[#0F7BFF]/10 text-[#0F7BFF] flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <span className="px-3 py-1 rounded-full bg-[#102A43] text-white text-[10px] font-bold uppercase tracking-wider">
                    {body.badge}
                  </span>
                </div>

                <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 mb-2.5 leading-snug">
                  {body.name}
                </h3>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-5">
                  {body.desc}
                </p>

                <div className="space-y-2.5 border-t border-slate-200/80 pt-4 text-xs sm:text-sm text-slate-700">
                  <div className="font-extrabold text-slate-900 text-[11px] uppercase tracking-wider mb-2">
                    Verification Steps:
                  </div>
                  {body.steps.map((st, sIdx) => (
                    <div key={sIdx} className="flex items-start gap-2.5">
                      <span className="w-5 h-5 rounded-full bg-white border border-slate-200 text-[#0F7BFF] font-bold text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                        {sIdx + 1}
                      </span>
                      <span className="leading-relaxed">{st}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
