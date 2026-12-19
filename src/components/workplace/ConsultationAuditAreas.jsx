import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import industrialHseImg from '../../assets/pages/audit-hse-safety.jpg';
import cyberDefenseImg from '../../assets/pages/audit-info-security.jpg';
import safetyInspectionImg from '../../assets/pages/audit-iso-systems.jpg';
import learningOnlineImg from '../../assets/pages/audit-statutory-compliance.jpg';

const auditAreas = [
  {
    badge: 'HSE Advisory',
    pill: 'ISO 45001 Aligned',
    level: 'Workplace Safety & Risk',
    title: 'Occupational Health & Safety Audits',
    image: industrialHseImg,
    description:
      'Comprehensive baseline workplace safety evaluations, hazard identification, and operational risk control measures conforming to local and international standards.',
    points: [
      'On-site safety inspection & hazard register',
      'Machinery, fire & emergency response protocols',
      'PPE compliance & workforce safety culture review',
    ],
    scope: 'On-Site & Action Report',
  },
  {
    badge: 'Digital Defense',
    pill: 'ISO 27001 Aligned',
    level: 'Cyber Governance',
    title: 'Information Security & Data Integrity',
    image: cyberDefenseImg,
    description:
      'Vulnerability assessment of corporate network architecture, staff phishing awareness evaluations, and enterprise data protection compliance.',
    points: [
      'Access control & defensive security governance',
      'Staff cyber hygiene & awareness readiness drills',
      'Incident triage & business continuity workflows',
    ],
    scope: 'Technical Gap Assessment',
  },
  {
    badge: 'ISO Systems',
    pill: 'Lead Auditor Led',
    level: 'Management Standards',
    title: 'Management Systems & ISO Alignment',
    image: safetyInspectionImg,
    description:
      'Pre-audit gap analyses and implementation facilitation for international management standards including ISO 9001, ISO 45001, and ISO 14001.',
    points: [
      'Stage 1 & Stage 2 certification readiness audits',
      'SOP & management manual standardisation',
      'Corrective & preventive action roadmaps',
    ],
    scope: 'Pre-Certification Audit',
  },
  {
    badge: 'Corporate Legal',
    pill: 'SECP & FBR',
    level: 'Statutory Governance',
    title: 'Statutory Corporate Compliance Review',
    image: learningOnlineImg,
    description:
      'Auditing statutory SECP standing, mandatory annual corporate filings, withholding tax records, and regulatory reporting alignment.',
    points: [
      'SECP Form A & Form 29 filing verification',
      'FBR withholding & corporate tax compliance check',
      'Board governance & statutory register review',
    ],
    scope: 'Corporate Health Check',
  },
];

export default function ConsultationAuditAreas() {
  return (
    <section id="audit-domains" className="py-16 lg:py-20 bg-[#F8FAFC] border-b border-slate-200 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10">
          <div className="w-10 h-0.5 bg-[#0F7BFF] rounded-full mb-3" />
          <span className="block text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#0098D4] mb-1.5">
            ADVISORY CATALOGUE
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Core Consultation &amp; Audit Domains
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600">
            Independent, practical consultancy engagements delivered by certified lead auditors and corporate specialists.
          </p>
        </div>

        {/* Astutis Catalogue Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {auditAreas.map((area, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl border border-slate-200/90 border-b-4 border-b-[#F59E0B] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden group hover:-translate-y-1"
            >
              <div>
                {/* Astutis Photographic Card Header with Curved Amber Corner Accent */}
                <div className="relative h-52 w-full overflow-hidden bg-slate-100">
                  <img
                    src={area.image}
                    alt={area.title}
                    loading="lazy"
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
                      {area.badge}
                    </span>
                  </div>

                  <div className="absolute bottom-3.5 left-3.5">
                    <span className="px-2.5 py-1 rounded-md bg-white/95 text-slate-900 text-[10px] font-bold shadow-xs">
                      {area.pill}
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 sm:p-7">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#0F7BFF] mb-1.5">
                    {area.level}
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-[#0F7BFF] transition-colors leading-snug mb-2.5">
                    {area.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-5">
                    {area.description}
                  </p>

                  <ul className="space-y-2 border-t border-slate-100 pt-4 text-xs sm:text-sm text-slate-700">
                    {area.points.map((pt, pIdx) => (
                      <li key={pIdx} className="flex items-center gap-2.5">
                        <Check className="w-4 h-4 text-[#0098D4] shrink-0" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Astutis Card Footer */}
              <div className="px-6 sm:px-7 py-4 border-t border-slate-100 flex items-center justify-between gap-3">
                <div>
                  <span className="block text-[10px] text-slate-400 uppercase tracking-wider font-bold">
                    DELIVERABLE FORMAT
                  </span>
                  <span className="text-xs sm:text-sm font-extrabold text-slate-900">
                    {area.scope}
                  </span>
                </div>

                <a
                  href="#corporate-form"
                  className="px-4 py-2 rounded-full border-2 border-slate-300 hover:border-[#0F7BFF] hover:bg-[#0F7BFF] text-slate-800 hover:text-white text-xs font-bold transition-all inline-flex items-center gap-1.5"
                >
                  <span>Request Audit</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
