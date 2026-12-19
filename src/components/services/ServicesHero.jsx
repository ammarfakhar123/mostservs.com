import React from 'react';
import { MessageCircle, ArrowRight } from 'lucide-react';
import PageHeroBanner from '../common/PageHeroBanner';
import { siteConfig } from '../../data/siteConfig';
import industrialHseImg from '../../assets/pages/services-hero.jpg';

export default function ServicesHero({ onOpenEnquiry }) {
  const whatsappUrl = siteConfig.getWhatsAppInquiryLink('Corporate Services Inquiry');

  return (
    <PageHeroBanner
      breadcrumbItems={[{ label: 'Services' }]}
      eyebrow="Enterprise Advisory & Compliance"
      titlePrefix="Corporate"
      titleHighlight="Services &"
      titleSuffix="Compliance"
      subtitle="Organisations rely on accredited qualifications, workplace risk audits, digital security governance, and statutory corporate compliance to protect their personnel and operations."
      image={industrialHseImg}
      imageAlt="Corporate Services and Compliance Solutions"
      cardTag="ISO · SECP · FBR Aligned"
      cardTitle="End-to-End Corporate Solutions"
      cardSubtitle="Chartered Practitioners · UK Ofqual Approved Centre"
      actions={
        <>
          {onOpenEnquiry ? (
            <button
              type="button"
              onClick={() => onOpenEnquiry('Corporate Services Consultation')}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#0098D4] to-[#0F7BFF] hover:from-[#0085BA] hover:to-[#0066EB] text-white font-bold text-xs sm:text-sm shadow-md transition-all hover:scale-102 cursor-pointer"
            >
              <span>Book Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : null}

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs sm:text-sm transition-all hover:scale-102"
          >
            <MessageCircle className="w-4 h-4 text-[#0098D4]" />
            <span>Talk to an Advisor</span>
          </a>
        </>
      }
    />
  );
}
