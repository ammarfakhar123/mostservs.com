import React from 'react';
import { MessageCircle, ArrowRight } from 'lucide-react';
import PageHeroBanner from '../common/PageHeroBanner';
import { siteConfig } from '../../data/siteConfig';
import hseBannerImg from '../../assets/pages/workplace-customised-hero.jpg';

function splitTitleForHighlight(fullTitle = '') {
  const words = fullTitle.trim().split(/\s+/);
  if (words.length <= 2) {
    return { prefix: '', highlight: fullTitle, suffix: '' };
  }
  const mid = Math.ceil(words.length / 2);
  return {
    prefix: words.slice(0, mid - 1).join(' '),
    highlight: words.slice(mid - 1, mid + 1).join(' '),
    suffix: words.slice(mid + 1).join(' '),
  };
}

export default function WorkplaceHero({
  title,
  subtitle,
  currentBreadcrumb,
  bgImage,
  anchorHref = '#workplace-content',
  anchorLabel = 'Explore Our Solutions',
  onOpenEnquiry,
}) {
  const heroImage = bgImage || hseBannerImg;
  const whatsappUrl = siteConfig.getWhatsAppInquiryLink(`Workplace Training - ${title}`, 'workplace');
  const { prefix, highlight, suffix } = splitTitleForHighlight(title);

  return (
    <PageHeroBanner
      breadcrumbItems={[
        { label: 'Workplace Training', href: '/workplace-training/customized-courses' },
        { label: currentBreadcrumb || title },
      ]}
      eyebrow="Workplace Training & Enterprise Solutions"
      titlePrefix={prefix}
      titleHighlight={highlight}
      titleSuffix={suffix}
      subtitle={subtitle}
      image={heroImage}
      imageAlt={title}
      cardTag="Corporate Cohorts"
      cardTitle={currentBreadcrumb || title}
      cardSubtitle="OTHM · IOSH · AOSH · On-Site & Virtual Delivery"
      actions={
        <>
          {onOpenEnquiry ? (
            <button
              type="button"
              onClick={() => onOpenEnquiry(title)}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#0098D4] to-[#0F7BFF] hover:from-[#0085BA] hover:to-[#0066EB] text-white font-bold text-xs sm:text-sm shadow-md transition-all hover:scale-102 cursor-pointer"
            >
              <span>Request Corporate Proposal</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <a
              href={anchorHref}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#0098D4] to-[#0F7BFF] hover:from-[#0085BA] hover:to-[#0066EB] text-white font-bold text-xs sm:text-sm shadow-md transition-all hover:scale-102"
            >
              <span>{anchorLabel}</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          )}

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs sm:text-sm transition-all hover:scale-102"
          >
            <MessageCircle className="w-4 h-4 text-[#0098D4]" />
            <span>WhatsApp Advisor</span>
          </a>
        </>
      }
    />
  );
}
