import React from 'react';
import { MessageCircle, ArrowRight } from 'lucide-react';
import PageHeroBanner from '../common/PageHeroBanner';
import { siteConfig } from '../../data/siteConfig';
import verificationHeroImg from '../../assets/pages/verification-hero.jpg';

export default function VerificationHero() {
  const whatsappUrl = siteConfig.getWhatsAppInquiryLink('Certificate Verification Assistance');

  return (
    <PageHeroBanner
      breadcrumbItems={[{ label: 'Certificate Verification' }]}
      eyebrow="Official Academic Registry"
      titlePrefix="Certificate"
      titleHighlight="Verification"
      subtitle="Verify the authenticity of professional certificates, transcripts, and diplomas issued through MOST Services Pvt Ltd and our affiliated UK awarding bodies."
      image={verificationHeroImg}
      imageAlt="Official Certificate and Transcript Verification Registry"
      cardTag="Tamper-Evident Registry"
      cardTitle="Global Credential Validation"
      cardSubtitle="OTHM · IOSH · AOSH · ICTQual Awarding Ledgers"
      actions={
        <>
          <a
            href="#verify-form"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#0098D4] to-[#0F7BFF] hover:from-[#0085BA] hover:to-[#0066EB] text-white font-bold text-xs sm:text-sm shadow-md transition-all hover:scale-102"
          >
            <span>Verify Certificate Now</span>
            <ArrowRight className="w-4 h-4" />
          </a>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs sm:text-sm transition-all hover:scale-102"
          >
            <MessageCircle className="w-4 h-4 text-[#0098D4]" />
            <span>WhatsApp Registry Desk</span>
          </a>
        </>
      }
    />
  );
}
