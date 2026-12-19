import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const workplaceFaqData = [
  {
    category: 'Corporate Delivery & Formats',
    questions: [
      {
        q: 'Can training sessions be conducted at our own office or factory premises?',
        a: 'Yes. Our approved instructors deliver in-company cohorts across all major industrial and commercial hubs in Pakistan, including Islamabad/Rawalpindi, Lahore, Karachi, Peshawar, and regional field sites.',
      },
      {
        q: 'What is the minimum cohort size required for customised corporate training?',
        a: 'In-house customised programmes typically run for groups of 5 to 30 learners per cohort, enabling practical hazard workshops, interactive case discussions, and individualised tutor mentoring.',
      },
      {
        q: 'Can we combine online self-paced modules with in-person workshops?',
        a: 'Yes. Our blended delivery model allows delegates to complete foundational theory online around active shifts, followed by focused practical workshops on-site or via live virtual classrooms.',
      },
    ],
  },
  {
    category: 'Curriculum & Accreditation',
    questions: [
      {
        q: 'Can our company’s internal Standard Operating Procedures (SOPs) be integrated into the course?',
        a: 'Yes. During our initial discovery stage, our lead consultants review your organisation’s risk assessments and internal SOPs to build tailored exercises relevant to your operations.',
      },
      {
        q: 'Are certificates issued to participating employees accredited?',
        a: 'Depending on the selected pathway, delegates receive regulated UK awarding body qualifications (OTHM, IOSH, AOSH, ICTQual AB) or official MOST Services Pvt Ltd Corporate Competency Certificates.',
      },
    ],
  },
  {
    category: 'Commercial Invoicing & Terms',
    questions: [
      {
        q: 'How does corporate invoicing and tax documentation work for registered companies?',
        a: 'We issue official corporate tax invoices compliant with SECP and FBR regulations, including NTN and tax withholding documentation, under standard institutional billing terms.',
      },
      {
        q: 'How do we obtain an official formal quotation or syllabus proposal?',
        a: 'Submit the corporate enquiry form on our Workplace Training page or email info@mostservs.com with expected delegate numbers, target discipline, and preferred delivery mode.',
      },
    ],
  },
];

export default function WorkplaceFAQsList() {
  const [activeTab, setActiveTab] = useState(0);
  const [openQuestion, setOpenQuestion] = useState(0);

  const currentCategory = workplaceFaqData[activeTab];

  return (
    <section id="workplace-faqs" className="py-16 lg:py-20 bg-white border-b border-slate-200 scroll-mt-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Astutis Centered FAQ Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="w-10 h-0.5 bg-[#0F7BFF] rounded-full mx-auto mb-3" />
          <span className="block text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#0098D4] mb-1.5">
            CORPORATE HELP CENTRE
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
            Your Workplace Training FAQs
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-slate-600">
            Clear answers regarding enterprise delivery formats, cohort sizes, accreditation standards, and corporate billing.
          </p>
        </div>

        {/* Clean Pill Category Tabs */}
        <div className="flex flex-wrap gap-2.5 justify-center mb-8">
          {workplaceFaqData.map((cat, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => {
                setActiveTab(idx);
                setOpenQuestion(0);
              }}
              className={`px-5 py-2 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                activeTab === idx
                  ? 'bg-[#0E1017] text-white shadow-xs'
                  : 'bg-[#F8FAFC] text-slate-700 border border-slate-200 hover:border-[#0F7BFF] hover:text-[#0F7BFF]'
              }`}
            >
              {cat.category}
            </button>
          ))}
        </div>

        {/* Astutis +/- Bordered Accordion */}
        <div className="space-y-3">
          {currentCategory.questions.map((item, qIdx) => {
            const isOpen = openQuestion === qIdx;
            return (
              <div
                key={qIdx}
                className={`rounded-xl border transition-all overflow-hidden ${
                  isOpen
                    ? 'border-[#0F7BFF] bg-[#F8FAFC] shadow-2xs'
                    : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenQuestion(isOpen ? -1 : qIdx)}
                  aria-expanded={isOpen}
                  className="w-full text-left px-5 py-4 sm:px-6 sm:py-5 flex items-center justify-between gap-4 cursor-pointer focus:outline-hidden"
                >
                  <span className="text-sm sm:text-base font-bold text-slate-900 leading-snug">
                    {item.q}
                  </span>
                  <span className="w-7 h-7 rounded-full border border-[#0F7BFF]/30 bg-white text-[#0F7BFF] flex items-center justify-center shrink-0">
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </span>
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 sm:px-6 sm:pb-6 text-xs sm:text-sm text-slate-700 leading-relaxed border-t border-slate-200/70 pt-3.5">
                    {item.a}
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
