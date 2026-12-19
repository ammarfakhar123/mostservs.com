import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import WorkplaceHero from '../../components/workplace/WorkplaceHero';
import CategoryStatsBar from '../../components/category/CategoryStatsBar';
import WorkplaceFAQsList from '../../components/workplace/WorkplaceFAQsList';
import EnterpriseBenefits from '../../components/workplace/EnterpriseBenefits';
import CourseInquiryCTA from '../../components/course/CourseInquiryCTA';
import learningOnlineImg from '../../assets/pages/workplace-faqs-hero.jpg';

export default function WorkplaceFAQsPage({ onOpenEnquiry }) {
  useEffect(() => {
    document.title = 'Workplace Training FAQs | MOST Services Pvt Ltd';
  }, []);

  return (
    <div className="bg-white">
      {/* 1. Astutis Photographic Split Hero */}
      <WorkplaceHero
        title="Workplace Training FAQs"
        subtitle="Clear, transparent guidance on enterprise delivery models, cohort scheduling, regulated UK accreditation standards, and corporate invoicing."
        secondParagraph="Browse our most common employer and HR enquiries below or connect directly with our corporate advisory desk."
        currentBreadcrumb="Workplace FAQs"
        bgImage={learningOnlineImg}
        anchorHref="#workplace-faqs"
        anchorLabel="Browse Employer FAQs"
        onOpenEnquiry={onOpenEnquiry}
      />

      {/* 2. Astutis Full-Width Dark Value Ribbon */}
      <CategoryStatsBar />

      {/* 3. Astutis 2-Column Editorial Overview */}
      <section className="py-14 lg:py-18 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="w-10 h-0.5 bg-[#0F7BFF] rounded-full mb-3" />
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-8">
            Supporting Employers &amp; Training Coordinators
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 text-sm sm:text-base text-slate-700 leading-relaxed">
            <div className="space-y-4">
              <p>
                Coordinating accredited training across shift patterns and multi-site teams requires dependable planning. Our dedicated enterprise account leads handle syllabus customisation, learner registration, attendance monitoring, and certificate dispatch from start to finish.
              </p>
              <p>
                All corporate engagements include transparent, all-inclusive fee structures with official FBR and SECP tax documentation — ensuring zero hidden examination or registration charges.
              </p>
            </div>

            <div className="space-y-4">
              <p>
                <strong className="font-semibold text-slate-900">
                  Need a tailored curriculum or an on-site safety gap audit before enrolling a cohort?
                </strong>
              </p>
              <p>
                Explore our{' '}
                <Link to="/workplace-training/customize-courses" className="text-[#0F7BFF] font-semibold hover:underline">
                  Customised Workplace Courses
                </Link>{' '}
                and{' '}
                <Link to="/workplace-training/consultation-services" className="text-[#0F7BFF] font-semibold hover:underline">
                  Corporate Consultation Services
                </Link>
                , or contact our Islamabad headquarters directly for a bespoke proposal within 24 business hours.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Astutis Centered +/- FAQ Accordion */}
      <WorkplaceFAQsList />

      {/* 5. Astutis Dark Navy Workforce Band */}
      <EnterpriseBenefits onOpenEnquiry={onOpenEnquiry} />

      {/* 6. Bottom Consultation Banner */}
      <CourseInquiryCTA courseTitle="Workplace Training FAQs" onOpenEnquiry={onOpenEnquiry} />
    </div>
  );
}
