import React from 'react';
import { MessageCircle, ArrowRight } from 'lucide-react';
import PageHeroBanner from '../common/PageHeroBanner';
import { siteConfig } from '../../data/siteConfig';
import learningOnlineImg from '../../assets/pages/tax-secp-hero.jpg';

export default function TaxSecpHero({ onOpenEnquiry }) {
  const whatsappUrl = siteConfig.getWhatsAppInquiryLink('SECP & Tax Advisory Inquiry');

  return (
    <PageHeroBanner
      breadcrumbItems={[{ label: 'Tax & SECP' }]}
      eyebrow="Corporate Secretarial & Fiscal Advisory"
      titlePrefix="SECP"
      titleHighlight="Compliance &"
      titleSuffix="Tax Advisory"
      subtitle="Official corporate secretarial services, Private Limited incorporation, mandatory annual statutory filings, and FBR taxation advisory managed by corporate governance practitioners."
      image={learningOnlineImg}
      imageAlt="SECP Corporate Registration and FBR Compliance"
      cardTag="SECP Entity: 0184424"
      cardTitle="SECP & FBR Statutory Filing"
      cardSubtitle="NTN · STRN · ATL Standing · Companies Act 2017"
      actions={
        <>
          {onOpenEnquiry ? (
            <button
              type="button"
              onClick={() => onOpenEnquiry('SECP Advisory Consultation')}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#0098D4] to-[#0F7BFF] hover:from-[#0085BA] hover:to-[#0066EB] text-white font-bold text-xs sm:text-sm shadow-md transition-all hover:scale-102 cursor-pointer"
            >
              <span>Consult SECP Specialist</span>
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
