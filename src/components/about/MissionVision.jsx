import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function MissionVision() {
  return (
    <section id="our-vision" className="py-16 lg:py-20 bg-white border-b border-slate-200 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Part 1: Astutis 2-Column Editorial Narrative */}
        <div className="mb-14">
          <div className="w-10 h-0.5 bg-[#0F7BFF] rounded-full mb-3" />
          <span className="block text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#0098D4] mb-1.5">
            WHO WE ARE
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight mb-8">
            Advancing Professional &amp; Corporate Standards
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 text-sm sm:text-base text-slate-700 leading-relaxed">
            <div className="space-y-4">
              <p>
                Headquartered in I-8 Markaz, Islamabad, MOST Services Pvt Ltd bridges international qualification frameworks with real-world operational capability. We serve working engineers, HSE managers, IT specialists, and corporate enterprises seeking globally recognised credentials without career interruption.
              </p>
              <p>
                Every programme we deliver combines rigorous syllabus governance with dedicated 1-on-1 tutor mentorship, scenario-based portfolio guidance, and transparent admissions support.
              </p>
            </div>

            <div className="space-y-4">
              <p>
                <strong className="font-semibold text-slate-900">
                  Trusted across 130+ countries with 5,000+ certified graduates, we operate as an approved delivery partner for UK Ofqual-regulated and international awarding bodies.
                </strong>
              </p>
              <p>
                Alongside individual qualifications in{' '}
                <Link to="/qualifications/hse" className="text-[#0F7BFF] font-semibold hover:underline">
                  Health &amp; Safety
                </Link>
                ,{' '}
                <Link to="/qualifications/information-technology" className="text-[#0F7BFF] font-semibold hover:underline">
                  Information Technology
                </Link>
                ,{' '}
                <Link to="/qualifications/cyber-security" className="text-[#0F7BFF] font-semibold hover:underline">
                  Cyber Security
                </Link>
                , and{' '}
                <Link to="/qualifications/artificial-intelligence" className="text-[#0F7BFF] font-semibold hover:underline">
                  Artificial Intelligence
                </Link>
                , we support organisations with bespoke{' '}
                <Link to="/workplace-training/customize-courses" className="text-[#0F7BFF] font-semibold hover:underline">
                  Workplace Training
                </Link>{' '}
                and{' '}
                <Link to="/tax-secp" className="text-[#0F7BFF] font-semibold hover:underline">
                  SECP &amp; FBR Compliance
                </Link>
                .
              </p>
            </div>
          </div>
        </div>

        {/* Part 2: Astutis 2-Column Soft Benefits Cards — Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          <div className="bg-[#F8FAFC] rounded-2xl border border-slate-200/80 p-7 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="w-9 h-9 rounded-full bg-[#0F7BFF]/10 text-[#0F7BFF] flex items-center justify-center mb-4">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-extrabold text-slate-900 mb-3">
                Our Mission
              </h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                To equip Pakistani and international professionals, engineers, and organisations with regulated qualifications and practical technical capabilities that drive career progression, workplace safety, and operational excellence.
              </p>
            </div>
            <div className="pt-5 border-t border-slate-200/80 text-xs text-slate-500 font-semibold mt-6">
              Empowering human potential through rigorous, accredited frameworks.
            </div>
          </div>

          <div className="bg-[#F8FAFC] rounded-2xl border border-slate-200/80 p-7 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="w-9 h-9 rounded-full bg-[#0F7BFF]/10 text-[#0F7BFF] flex items-center justify-center mb-4">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-extrabold text-slate-900 mb-3">
                Our Vision
              </h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                To be the most trusted corporate education, workplace health &amp; safety, and statutory advisory institution in the region — recognised for unwavering academic integrity, learner outcomes, and measurable enterprise value.
              </p>
            </div>
            <div className="pt-5 border-t border-slate-200/80 text-xs text-slate-500 font-semibold mt-6">
              Setting the regional benchmark in regulated vocational higher education.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
