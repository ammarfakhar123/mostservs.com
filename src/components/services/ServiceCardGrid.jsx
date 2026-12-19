import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import hseBannerImg from '../../assets/pages/service-regulated-qualifications.jpg';
import industrialHseImg from '../../assets/pages/service-workplace-cohorts.jpg';
import safetyInspectionImg from '../../assets/pages/service-hse-inspections.jpg';
import cyberBannerImg from '../../assets/pages/service-cyber-enablement.jpg';
import learningOnlineImg from '../../assets/pages/service-secp-incorporation.jpg';
import dataScienceImg from '../../assets/pages/service-fbr-taxation.jpg';

const corporateServices = [
  {
    badge: 'Core Portfolio',
    pill: 'Ofqual Regulated',
    tag: 'Academic & Professional',
    title: 'Regulated UK & International Qualifications',
    image: hseBannerImg,
    description:
      'Accredited diplomas and benchmark certificates across Health & Safety, Cyber Security, Artificial Intelligence, and Information Technology.',
    link: '/qualifications',
    scopeLabel: '60+ Accredited Pathways',
    features: [
      'Ofqual-regulated UK awarding bodies',
      'Flexible online, virtual & distance study',
      'Direct pathway to UK university top-up degrees',
    ],
  },
  {
    badge: 'Enterprise',
    pill: 'On-Site & Virtual',
    tag: 'Workforce Development',
    title: 'Workplace Training & Cohort Upskilling',
    image: industrialHseImg,
    description:
      'Customised workforce learning programmes engineered to close organisational skill gaps and maintain operational excellence.',
    link: '/workplace-training/customized-courses',
    scopeLabel: '5 to 30+ Staff Cohorts',
    features: [
      'On-premise or live virtual classroom delivery',
      'Tailored case studies aligned to site SOPs',
      'HR attendance & progress reporting',
    ],
  },
  {
    badge: 'HSE Advisory',
    pill: 'ISO 45001 Aligned',
    tag: 'Safety & Compliance',
    title: 'HSE Risk Audits & Workplace Safety Inspections',
    image: safetyInspectionImg,
    description:
      'Independent health, safety, and environmental gap assessments, workplace hazard evaluations, and incident-reduction advisory.',
    link: '/workplace-training/consultation-services',
    scopeLabel: 'Chartered Lead Auditors',
    features: [
      'Comprehensive on-site hazard inspections',
      'Statutory compliance gap analysis',
      'PPE & emergency readiness protocols',
    ],
  },
  {
    badge: 'Digital Defense',
    pill: 'SOC & Governance',
    tag: 'Cyber Infrastructure',
    title: 'Enterprise Cyber Security & IT Enablement',
    image: cyberBannerImg,
    description:
      'Corporate cyber hygiene evaluations, defensive security architectures, and accredited technical staff capability building.',
    link: '/qualifications/cyber-security',
    scopeLabel: 'Levels 3 to 7 Pathways',
    features: [
      'Network defense & incident triage training',
      'Staff phishing awareness & risk assessments',
      'Governance & cloud security alignment',
    ],
  },
  {
    badge: 'Corporate Legal',
    pill: 'SECP Registered',
    tag: 'Statutory Secretarial',
    title: 'Corporate SECP Filings & Company Incorporation',
    image: learningOnlineImg,
    description:
      'End-to-end statutory corporate advisory for private limited companies, annual return submissions, and Companies Act compliance.',
    link: '/tax-secp',
    scopeLabel: 'Pvt Ltd • SMC • LLP',
    features: [
      'PVT LTD & SMC incorporation setup',
      'Statutory Form A, Form 29 & annual filings',
      'Director & share capital restructuring',
    ],
  },
  {
    badge: 'Fiscal Advisory',
    pill: 'FBR IRIS Aligned',
    tag: 'Taxation & Compliance',
    title: 'FBR Tax Advisory & Regulatory Filings',
    image: dataScienceImg,
    description:
      'Professional tax planning, NTN registration, Sales Tax (STRN) enrolment, and periodic corporate withholding tax return filings.',
    link: '/tax-secp',
    scopeLabel: 'Corporate & ATL Standing',
    features: [
      'Corporate & individual NTN registrations',
      'Monthly & annual FBR tax return filings',
      'Withholding tax auditing & compliance',
    ],
  },
];

export default function ServiceCardGrid() {
  return (
    <section id="services-list" className="py-16 lg:py-20 bg-[#F8FAFC] border-b border-slate-200 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <div className="w-10 h-0.5 bg-[#0F7BFF] rounded-full mb-3" />
          <span className="block text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#0098D4] mb-1.5">
            SERVICE CATALOGUE
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Corporate &amp; Advisory Services
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600">
            Explore our portfolio of accredited education, workplace safety, technical auditing, and statutory corporate governance solutions.
          </p>
        </div>

        {/* Astutis 3-Column Catalogue Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {corporateServices.map((svc, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl border border-slate-200/90 border-b-4 border-b-[#F59E0B] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden group hover:-translate-y-1"
            >
              <div>
                {/* Astutis Card Image Header with Warm-Amber Curved Corner Accent */}
                <div className="relative h-52 w-full overflow-hidden bg-slate-100">
                  <img
                    src={svc.image}
                    alt={svc.title}
                    loading={idx < 3 ? 'eager' : 'lazy'}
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

                {/* Card Body */}
                <div className="p-6">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#0F7BFF] mb-1.5">
                    {svc.tag}
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#0F7BFF] transition-colors leading-snug mb-2.5">
                    <Link to={svc.link}>{svc.title}</Link>
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                    {svc.description}
                  </p>

                  <ul className="space-y-1.5 border-t border-slate-100 pt-3.5 text-xs text-slate-700">
                    {svc.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-[#0098D4] mt-0.5 shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Astutis Card Footer */}
              <div className="p-6 pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
                <div>
                  <span className="block text-[10px] text-slate-400 uppercase tracking-wider font-bold">
                    DELIVERY / SCOPE
                  </span>
                  <span className="text-xs sm:text-sm font-extrabold text-slate-900">
                    {svc.scopeLabel}
                  </span>
                </div>

                <Link
                  to={svc.link}
                  className="px-4 py-2 rounded-full border-2 border-slate-300 hover:border-[#0F7BFF] hover:bg-[#0F7BFF] text-slate-800 hover:text-white text-xs font-bold transition-all inline-flex items-center gap-1.5 shadow-2xs"
                >
                  <span>More Info</span>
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
