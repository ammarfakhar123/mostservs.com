import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const verificationFaqs = [
  {
    q: 'How long does centre verification take?',
    a: 'Verification requests submitted with accurate registration numbers are typically confirmed within 48 to 72 business hours. Urgent background screening enquiries for corporate employers can be prioritised upon request.',
  },
  {
    q: 'Can employers request an official verification letter directly from MOST Services?',
    a: 'Yes. An authorised verification letter stamped and signed by the Academic Registrar can be issued directly to verified corporate HR departments, universities, and background screening agencies.',
  },
  {
    q: 'What should I do if my newly completed qualification does not yet appear online?',
    a: 'Newly completed cohorts undergo a scheduled External Quality Assurance (EQA) moderation cycle with the awarding body prior to final certificate release. Contact our Islamabad registry desk with your cohort details for interim transcript confirmation.',
  },
  {
    q: 'Are OTHM qualifications accepted for UK university degree and master’s top-ups?',
    a: 'Yes. OTHM Level 6 and Level 7 diplomas are regulated by Ofqual (England) on the RQF framework and carry 120 UK academic credits recognised by partner universities for direct progression into final-year undergraduate and MBA/MSc dissertation stages.',
  },
];

export default function VerificationFAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="py-16 lg:py-20 bg-white border-b border-slate-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="w-10 h-0.5 bg-[#0F7BFF] rounded-full mx-auto mb-3" />
          <span className="block text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#0098D4] mb-1.5">
            REGISTRY HELP CENTRE
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
            Your Certificate Verification FAQs
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-slate-600">
            Answers regarding transcript validation, employer screening letters, and moderation timelines.
          </p>
        </div>

        <div className="space-y-3">
          {verificationFaqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className={`rounded-xl border transition-all overflow-hidden ${
                  isOpen
                    ? 'border-[#0F7BFF] bg-[#F8FAFC] shadow-2xs'
                    : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  aria-expanded={isOpen}
                  className="w-full text-left px-5 py-4 sm:px-6 sm:py-5 flex items-center justify-between gap-4 cursor-pointer focus:outline-hidden"
                >
                  <span className="text-sm sm:text-base font-bold text-slate-900 leading-snug">
                    {faq.q}
                  </span>
                  <span className="w-7 h-7 rounded-full border border-[#0F7BFF]/30 bg-white text-[#0F7BFF] flex items-center justify-center shrink-0">
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </span>
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 sm:px-6 sm:pb-6 text-xs sm:text-sm text-slate-700 leading-relaxed border-t border-slate-200/70 pt-3.5">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
