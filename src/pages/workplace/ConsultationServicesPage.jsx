import React, { useEffect } from 'react';
import WorkplaceHero from '../../components/workplace/WorkplaceHero';
import CategoryStatsBar from '../../components/category/CategoryStatsBar';
import ConsultationAuditAreas from '../../components/workplace/ConsultationAuditAreas';
import EnterpriseBenefits from '../../components/workplace/EnterpriseBenefits';
import WorkplaceInquiryForm from '../../components/workplace/WorkplaceInquiryForm';
import CourseInquiryCTA from '../../components/course/CourseInquiryCTA';
import safetyInspectionImg from '../../assets/pages/workplace-consultation-hero.jpg';
import industrialHseImg from '../../assets/pages/workplace-consultation-circle.jpg';

export default function ConsultationServicesPage({ onOpenEnquiry }) {
  useEffect(() => {
    document.title = 'Corporate Consultation Services | MOST Services Pvt Ltd';
  }, []);

  return (
    <div className="bg-white">
      {/* 1. Astutis Photographic Split Hero */}
      <WorkplaceHero
        title="Corporate Consultation Services"
        subtitle="Independent, practical consultancy and gap analysis delivered by chartered practitioners to safeguard your workforce, strengthen cyber resilience, and maintain statutory compliance."
        secondParagraph="Explore our core audit domains, ISO management systems alignment, and corporate compliance advisory below."
        currentBreadcrumb="Consultation Services"
        bgImage={safetyInspectionImg}
        anchorHref="#consultation-overview"
        anchorLabel="Explore Audit Domains"
        onOpenEnquiry={onOpenEnquiry}
      />

      {/* 2. Astutis Full-Width Dark Value Ribbon */}
      <CategoryStatsBar />

      {/* 3. Astutis Circular-Masked Photo Split ("Helping You To Train & Protect Your Staff") */}
      <section id="consultation-overview" className="py-16 lg:py-20 bg-white border-b border-slate-200 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div>
                <div className="w-10 h-0.5 bg-[#0F7BFF] rounded-full mb-3" />
                <span className="block text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#0098D4] mb-1.5">
                  CONSULTATION SERVICE
                </span>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                  Helping You Train &amp; Protect Your Staff
                </h2>
              </div>

              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                Independent and practical consultancy support provided by our certified Health, Safety, Environmental, Cyber Security, and Corporate Governance practitioners. We work alongside your leadership teams to identify operational vulnerabilities before they escalate into incidents or regulatory penalties.
              </p>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Every engagement produces clear, prioritised corrective action roadmaps — whether preparing for{' '}
                <strong className="text-slate-900">ISO 45001 / ISO 9001 certification</strong>, conducting baseline facility hazard inspections, or reviewing statutory corporate filings.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="#audit-domains"
                  className="px-6 py-2.5 rounded-full bg-gradient-to-r from-[#0098D4] to-[#0F7BFF] hover:from-[#0085BA] hover:to-[#0066EB] text-white text-xs sm:text-sm font-bold shadow-md transition-all"
                >
                  View Audit Domains
                </a>
                <a
                  href="#corporate-form"
                  className="px-6 py-2.5 rounded-full border-2 border-slate-300 hover:border-[#0F7BFF] hover:bg-[#0F7BFF] text-slate-800 hover:text-white text-xs sm:text-sm font-bold transition-all"
                >
                  Get in Touch
                </a>
              </div>
            </div>

            {/* Right Column: Astutis Circular-Masked Photo + Warm Amber Circle Accent */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-72 h-72 sm:w-80 sm:h-80">
                {/* Circular Photograph */}
                <div className="w-full h-full rounded-full overflow-hidden border-4 border-slate-100 shadow-xl relative z-0">
                  <img
                    src={industrialHseImg}
                    alt="Corporate safety and compliance consultation"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Warm Amber Geometric Circle Accent */}
                <div className="absolute -bottom-3 -left-2 w-24 h-24 rounded-full bg-[#F59E0B] pointer-events-none z-10 shadow-md" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Astutis Catalogue Cards Grid — 4 Core Audit Domains */}
      <ConsultationAuditAreas />

      {/* 5. Astutis Dark Navy Workforce Band */}
      <EnterpriseBenefits onOpenEnquiry={onOpenEnquiry} />

      {/* 6. Astutis "Ready to Talk?" Split Proposal Form */}
      <WorkplaceInquiryForm preselectedTopic="Workplace Consultation & Audit" />

      {/* 7. Bottom Consultation Banner */}
      <CourseInquiryCTA courseTitle="Corporate Consultation" onOpenEnquiry={onOpenEnquiry} />
    </div>
  );
}
