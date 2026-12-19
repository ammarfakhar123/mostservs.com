import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import ServicesHero from '../components/services/ServicesHero';
import CategoryStatsBar from '../components/category/CategoryStatsBar';
import ServiceCardGrid from '../components/services/ServiceCardGrid';
import CorporatePartnership from '../components/services/CorporatePartnership';
import WorkplaceInquiryForm from '../components/workplace/WorkplaceInquiryForm';
import CourseInquiryCTA from '../components/course/CourseInquiryCTA';

export default function ServicesPage({ onOpenEnquiry }) {
  useEffect(() => {
    document.title = 'Corporate & Advisory Services | MOST Services Pvt Ltd';
  }, []);

  return (
    <div className="bg-white">
      {/* 1. Astutis Photographic Split Hero */}
      <ServicesHero onOpenEnquiry={onOpenEnquiry} />

      {/* 2. Astutis Full-Width Dark Value Strip */}
      <CategoryStatsBar />

      {/* 3. Astutis 2-Column Editorial Overview */}
      <section className="py-14 lg:py-18 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="w-10 h-0.5 bg-[#0F7BFF] rounded-full mb-3" />
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-8">
            What Corporate Services Do We Provide?
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 text-sm sm:text-base text-slate-700 leading-relaxed">
            <div className="space-y-4">
              <p>
                MOST Services Pvt Ltd provides an integrated suite of accredited professional education, workplace safety consultancy, enterprise digital defense enablement, and statutory corporate legal advisory from our Islamabad headquarters.
              </p>
              <p>
                Our multidisciplinary model enables employers and individual professionals to engage a single accountable partner for regulated workforce qualifications, ISO management system audits, and ongoing corporate compliance.
              </p>
            </div>

            <div className="space-y-4">
              <p>
                <strong className="font-semibold text-slate-900">
                  Every engagement is delivered by qualified practitioners under strict internal quality assurance and statutory governance standards.
                </strong>
              </p>
              <p>
                Explore our individual discipline pathways across{' '}
                <Link to="/qualifications" className="text-[#0F7BFF] font-semibold hover:underline">
                  Regulated Qualifications
                </Link>
                ,{' '}
                <Link to="/workplace-training/customize-courses" className="text-[#0F7BFF] font-semibold hover:underline">
                  Workplace Cohort Training
                </Link>
                ,{' '}
                <Link to="/workplace-training/consultation-services" className="text-[#0F7BFF] font-semibold hover:underline">
                  Technical Audits
                </Link>
                , and{' '}
                <Link to="/tax-secp" className="text-[#0F7BFF] font-semibold hover:underline">
                  SECP &amp; FBR Advisory
                </Link>{' '}
                below.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Astutis 3-Column Service Catalogue Cards Grid */}
      <ServiceCardGrid />

      {/* 5. Astutis Dark Navy Strategic Corporate Partnerships Band */}
      <CorporatePartnership />

      {/* 6. Astutis Split Corporate Enquiry Form */}
      <WorkplaceInquiryForm preselectedTopic="General Corporate Services" />

      {/* 7. Bottom Consultation CTA Banner */}
      <CourseInquiryCTA courseTitle="Corporate Services" onOpenEnquiry={onOpenEnquiry} />
    </div>
  );
}
