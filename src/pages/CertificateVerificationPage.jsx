import React, { useEffect } from 'react';
import VerificationHero from '../components/verification/VerificationHero';
import CategoryStatsBar from '../components/category/CategoryStatsBar';
import VerificationForm from '../components/verification/VerificationForm';
import AwardingBodyGuides from '../components/verification/AwardingBodyGuides';
import FraudAlertNotice from '../components/verification/FraudAlertNotice';
import VerificationFAQ from '../components/verification/VerificationFAQ';
import CourseInquiryCTA from '../components/course/CourseInquiryCTA';

export default function CertificateVerificationPage({ onOpenEnquiry }) {
  useEffect(() => {
    document.title = 'Certificate Verification Registry | MOST Services Pvt Ltd';
  }, []);

  return (
    <div className="bg-white">
      {/* 1. Astutis Photographic Split Hero */}
      <VerificationHero />

      {/* 2. Astutis Full-Width Dark Value Strip */}
      <CategoryStatsBar />

      {/* 3. Astutis 2-Column Editorial Overview */}
      <section className="py-14 lg:py-18 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="w-10 h-0.5 bg-[#0F7BFF] rounded-full mb-3" />
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-8">
            How Official Credential Verification Works
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 text-sm sm:text-base text-slate-700 leading-relaxed">
            <div className="space-y-4">
              <p>
                Employers, university admissions offices, and international licensing bodies rely on verifiable academic records to confirm candidate competency. Every learner completing a qualification or corporate programme through MOST Services Pvt Ltd is logged in our permanent Islamabad Academic Registry alongside the respective awarding body ledger.
              </p>
              <p>
                Regulated UK certificates — including OTHM diplomas — carry tamper-evident QR verification codes, security watermarks, and unique learner registration numbers that validate directly against the awarding organisation&apos;s database.
              </p>
            </div>

            <div className="space-y-4">
              <p>
                <strong className="font-semibold text-slate-900">
                  We offer two complementary verification channels for complete institutional transparency:
                </strong>
              </p>
              <p>
                Use our <strong>Centre Verification Request</strong> form below for manual cohort registry checks and official stamped HR confirmation letters, or follow our <strong>Direct Awarding Body Guides</strong> to validate credentials straight through OTHM, IOSH, AOSH, and ICTQual AB portals.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Astutis Split Verification Form */}
      <VerificationForm />

      {/* 5. Astutis 2x2 Key Information Grid — Awarding Body Verification Guides */}
      <AwardingBodyGuides />

      {/* 6. Astutis Dark Navy Integrity & Anti-Fraud Band */}
      <FraudAlertNotice />

      {/* 7. Astutis Centered +/- Verification FAQ Accordion */}
      <VerificationFAQ />

      {/* 8. Bottom Consultation CTA Banner */}
      <CourseInquiryCTA courseTitle="Verification Services" onOpenEnquiry={onOpenEnquiry} />
    </div>
  );
}
