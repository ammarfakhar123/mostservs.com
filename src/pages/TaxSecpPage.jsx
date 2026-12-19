import React, { useEffect } from 'react';
import TaxSecpHero from '../components/tax-secp/TaxSecpHero';
import CategoryStatsBar from '../components/category/CategoryStatsBar';
import SecpServicesGrid from '../components/tax-secp/SecpServicesGrid';
import FbrTaxAdvisory from '../components/tax-secp/FbrTaxAdvisory';
import ComplianceChecklist from '../components/tax-secp/ComplianceChecklist';
import WorkplaceInquiryForm from '../components/workplace/WorkplaceInquiryForm';
import CourseInquiryCTA from '../components/course/CourseInquiryCTA';

export default function TaxSecpPage({ onOpenEnquiry }) {
  useEffect(() => {
    document.title = 'SECP Registration & FBR Tax Advisory | MOST Services Pvt Ltd';
  }, []);

  return (
    <div className="bg-white">
      {/* 1. Astutis Photographic Split Hero */}
      <TaxSecpHero onOpenEnquiry={onOpenEnquiry} />

      {/* 2. Astutis Full-Width Dark Value Strip */}
      <CategoryStatsBar />

      {/* 3. Astutis 2-Column Editorial Overview */}
      <section className="py-14 lg:py-18 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="w-10 h-0.5 bg-[#0F7BFF] rounded-full mb-3" />
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-8">
            Corporate Statutory &amp; Fiscal Compliance Explained
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 text-sm sm:text-base text-slate-700 leading-relaxed">
            <div className="space-y-4">
              <p>
                Establishing and operating a corporate entity in Pakistan requires continuous adherence to both the Securities and Exchange Commission of Pakistan (SECP) under the Companies Act 2017 and the Federal Board of Revenue (FBR) under the Income Tax and Sales Tax frameworks.
              </p>
              <p>
                Timely corporate secretarial filings and accurate tax reconciliations protect directors from statutory penalties, preserve Active Taxpayer List (ATL) benefits, and ensure clean due-diligence records for banking and enterprise tenders.
              </p>
            </div>

            <div className="space-y-4">
              <p>
                <strong className="font-semibold text-slate-900">
                  MOST Services Pvt Ltd (SECP Registered Entity: 0184424) provides end-to-end corporate incorporation, statutory return management, and FBR fiscal representation.
                </strong>
              </p>
              <p>
                Whether launching a new Private Limited (Pvt Ltd) or Single Member Company (SMC), restructuring board equity, or managing monthly withholding statements, our Islamabad advisory team delivers transparent, fixed-scope support.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Astutis Catalogue Cards Grid — SECP Secretarial Services */}
      <SecpServicesGrid />

      {/* 5. Astutis Key Information Grid — FBR Tax Services */}
      <FbrTaxAdvisory />

      {/* 6. Astutis Dark Navy Statutory Compliance Split */}
      <ComplianceChecklist />

      {/* 7. Astutis Split Corporate Consultation Form */}
      <WorkplaceInquiryForm preselectedTopic="Tax & SECP Advisory" />

      {/* 8. Bottom Consultation CTA Banner */}
      <CourseInquiryCTA courseTitle="Tax & SECP Advisory" onOpenEnquiry={onOpenEnquiry} />
    </div>
  );
}
