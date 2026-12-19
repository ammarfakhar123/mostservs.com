import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import othmLogo from '../../assets/accreditors/othm.webp';
import ioshLogo from '../../assets/accreditors/iosh.webp';
import aoshLogo from '../../assets/accreditors/aosh.webp';
import ictqualLogo from '../../assets/accreditors/ictqual.webp';

const partners = [
  {
    name: 'OTHM Qualifications',
    badge: 'Ofqual Regulated',
    type: 'UK RQF Levels 3 – 7',
    logo: othmLogo,
    href: '/qualifications',
    desc: 'Regulated by Ofqual (England) and mapped to the Regulated Qualifications Framework (RQF) with direct UK university degree & master’s progression.',
  },
  {
    name: 'IOSH',
    badge: 'Chartered Body',
    type: 'Global Safety Standard',
    logo: ioshLogo,
    href: '/qualifications/hse/iosh',
    desc: 'Institution of Occupational Safety and Health — the world’s chartered professional body for workplace safety supervisors and managers.',
  },
  {
    name: 'AOSH Awarding Body',
    badge: 'International HSE',
    type: 'Occupational Safety',
    logo: aoshLogo,
    href: '/qualifications/hse/aosh',
    desc: 'Delivering comprehensive occupational safety and risk governance certifications recognised across regional energy and industrial sectors.',
  },
  {
    name: 'ICTQual AB',
    badge: 'Approved Pathways',
    type: 'Vocational Competency',
    logo: ictqualLogo,
    href: '/qualifications/hse/ictqual-ab',
    desc: 'Practical, workplace competency certifications engineered for operational supervisors, safety officers, and technical personnel.',
  },
];

export default function AccreditationPartners() {
  return (
    <section id="accreditations" className="py-16 lg:py-20 bg-[#F8FAFC] border-b border-slate-200 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <div className="w-10 h-0.5 bg-[#0F7BFF] rounded-full mb-3" />
          <span className="block text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#0098D4] mb-1.5">
            OFFICIAL ACCREDITORS
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
            Awarding Bodies &amp; Regulatory Alignment
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-slate-600">
            We operate in strict adherence to quality assurance, assessment, and external verification benchmarks established by regulated international awarding organisations.
          </p>
        </div>

        {/* Astutis 4-Column Accreditor Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {partners.map((p, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl border border-slate-200/90 border-b-4 border-b-[#F59E0B] p-6 flex flex-col justify-between shadow-sm hover:shadow-xl transition-all duration-300 group hover:-translate-y-1"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-5">
                  <div className="h-11 px-3 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-center">
                    <img
                      src={p.logo}
                      alt={p.name}
                      loading="lazy"
                      className="max-h-7 w-auto object-contain"
                    />
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-[#102A43] text-white text-[10px] font-bold uppercase tracking-wider">
                    {p.badge}
                  </span>
                </div>

                <div className="text-[11px] font-bold uppercase tracking-wider text-[#0F7BFF] mb-1">
                  {p.type}
                </div>
                <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#0F7BFF] transition-colors mb-2.5">
                  {p.name}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6">
                  {p.desc}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-end">
                <Link
                  to={p.href}
                  className="px-4 py-1.5 rounded-full border-2 border-slate-300 hover:border-[#0F7BFF] hover:bg-[#0F7BFF] text-slate-800 hover:text-white text-xs font-bold transition-all inline-flex items-center gap-1.5"
                >
                  <span>View Courses</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
