import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import WorkplaceHero from '../../components/workplace/WorkplaceHero';
import CategoryStatsBar from '../../components/category/CategoryStatsBar';
import CustomizationProcess from '../../components/workplace/CustomizationProcess';
import EnterpriseBenefits from '../../components/workplace/EnterpriseBenefits';
import WorkplaceInquiryForm from '../../components/workplace/WorkplaceInquiryForm';
import WorkplaceFAQsList from '../../components/workplace/WorkplaceFAQsList';
import CourseInquiryCTA from '../../components/course/CourseInquiryCTA';
import hseBannerImg from '../../assets/pages/workplace-customised-hero.jpg';

export default function CustomizedCoursesPage({ onOpenEnquiry }) {
  useEffect(() => {
    document.title = 'Customised Corporate Courses | MOST Services Pvt Ltd';
  }, []);

  return (
    <div className="bg-white">
      {/* 1. Astutis Photographic Split Hero */}
      <WorkplaceHero
        title="Customised Courses for Your Workforce"
        subtitle="Companies and corporate leaders utilise accredited workplace training to strengthen operational safety, technical capability, and statutory compliance across every level of their organisation."
        secondParagraph="Explore our bespoke corporate delivery formats, tailored SOP integration, and accredited cohort programmes below."
        currentBreadcrumb="Customised Courses"
        bgImage={hseBannerImg}
        anchorHref="#workplace-content"
        anchorLabel="Explore Corporate Solutions"
        onOpenEnquiry={onOpenEnquiry}
      />

      {/* 2. Astutis Full-Width Dark Value Ribbon */}
      <CategoryStatsBar />

      {/* 3. Astutis 2-Column Editorial Overview ("What is Customised Workplace Training?") */}
      <section id="workplace-content" className="py-14 lg:py-18 bg-white border-b border-slate-200 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="w-10 h-0.5 bg-[#0F7BFF] rounded-full mb-3" />
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-8">
            What is Customised Workplace Training?
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 text-sm sm:text-base text-slate-700 leading-relaxed">
            <div className="space-y-4">
              <p>
                Customised workplace training adapts internationally benchmarked qualifications and vocational frameworks directly to your organisation&apos;s site hazards, digital infrastructure, and regulatory environment. Rather than generic examples, cohorts work through real operational scenarios drawn from your industry.
              </p>
              <p>
                From industrial engineering and manufacturing plants to enterprise IT departments, structured workforce upskilling reduces lost-time incidents, strengthens staff retention, and ensures auditable compliance with national and international legislation.
              </p>
            </div>

            <div className="space-y-4">
              <p>
                <strong className="font-semibold text-slate-900">
                  MOST Services Pvt Ltd delivers approved corporate cohorts aligned with UK Ofqual-regulated awarding bodies including OTHM, IOSH, AOSH, and ICTQual AB.
                </strong>
              </p>
              <p>
                Our enterprise training programmes are created and delivered by experienced industry practitioners across four flexible modes:{' '}
                <Link to="/qualifications" className="text-[#0F7BFF] font-semibold hover:underline">
                  On-Site Classroom
                </Link>
                ,{' '}
                <Link to="/qualifications" className="text-[#0F7BFF] font-semibold hover:underline">
                  Live Virtual Cohorts
                </Link>
                ,{' '}
                <Link to="/qualifications" className="text-[#0F7BFF] font-semibold hover:underline">
                  Online Self-Paced
                </Link>
                , and{' '}
                <Link to="/workplace-training/consultation-services" className="text-[#0F7BFF] font-semibold hover:underline">
                  Blended Corporate Pathways
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Astutis Dark Navy Workforce Band + Floating White Delivery Card */}
      <EnterpriseBenefits onOpenEnquiry={onOpenEnquiry} />

      {/* 5. Astutis 2x2 Key Information Methodology Grid */}
      <CustomizationProcess />

      {/* 6. Astutis "Ready to Talk?" Split Enquiry Section */}
      <WorkplaceInquiryForm preselectedTopic="Customized Corporate Training" />

      {/* 7. Astutis Centered +/- FAQ Accordion */}
      <WorkplaceFAQsList />

      {/* 8. Bottom Consultation Banner */}
      <CourseInquiryCTA courseTitle="Customised Workplace Courses" onOpenEnquiry={onOpenEnquiry} />
    </div>
  );
}
