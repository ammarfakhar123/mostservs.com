import React from 'react';
import { MessageCircle, ArrowRight } from 'lucide-react';
import PageHeroBanner from '../common/PageHeroBanner';
import { siteConfig } from '../../data/siteConfig';

import hseBannerImg from '../../assets/images/hse-banner.jpg';
import aiBannerImg from '../../assets/images/ai-banner.jpg';
import cyberBannerImg from '../../assets/images/cyber-banner.jpg';
import itBannerImg from '../../assets/images/it-category-banner.jpg';

const categoryImages = {
  hse: hseBannerImg,
  'artificial-intelligence': aiBannerImg,
  'cyber-security': cyberBannerImg,
  'information-technology': itBannerImg,
};

const categoryHeroMeta = {
  hse: {
    eyebrow: 'Occupational Safety & Compliance',
    titlePrefix: 'HSE',
    titleHighlight: 'Qualifications',
    cardTag: 'UK Ofqual Regulated',
    cardTitle: 'OTHM · IOSH · AOSH · ICTQual',
    cardSubtitle: '98.4% pass rate · Approved Training Centre',
  },
  'information-technology': {
    eyebrow: 'Digital & Technical Pathways',
    titlePrefix: 'Information',
    titleHighlight: 'Technology',
    cardTag: 'Industry-Aligned Diplomas',
    cardTitle: 'IT & Software Engineering Pathways',
    cardSubtitle: 'Practical labs · UK & International Recognition',
  },
  'cyber-security': {
    eyebrow: 'Information Security & Defense',
    titlePrefix: 'Cyber',
    titleHighlight: 'Security',
    cardTag: 'Hands-On Security Labs',
    cardTitle: 'Cyber Defense & Risk Governance',
    cardSubtitle: 'Practitioner-led cohorts · Global Standards',
  },
  'artificial-intelligence': {
    eyebrow: 'Applied Machine Intelligence',
    titlePrefix: 'Artificial',
    titleHighlight: 'Intelligence',
    cardTag: 'Applied AI & Data',
    cardTitle: 'AI & Data Science Qualifications',
    cardSubtitle: 'Project-based learning · Tutor supported',
  },
};

export default function CategoryHero({ category }) {
  if (!category) return null;

  const key = category.id || category.slug;
  const bgImage = categoryImages[key] || hseBannerImg;
  const displayTitle = key === 'hse' ? 'HSE Qualifications' : category.shortTitle || category.title;
  const meta = categoryHeroMeta[key] || {
    eyebrow: category.categoryTag || 'Accredited Qualifications',
    titleHighlight: displayTitle,
    cardTag: 'UK Regulated Standards',
    cardTitle: displayTitle,
    cardSubtitle: 'Flexible online, virtual & classroom modes',
  };

  const whatsappUrl = siteConfig.getWhatsAppInquiryLink(`${displayTitle}`);

  return (
    <PageHeroBanner
      breadcrumbItems={[
        { label: 'Qualifications', href: '/qualifications' },
        { label: displayTitle },
      ]}
      eyebrow={meta.eyebrow}
      titlePrefix={meta.titlePrefix}
      titleHighlight={meta.titleHighlight}
      subtitle={
        category.intro ||
        'Acquire globally recognised qualifications designed to strengthen workplace competence, regulatory compliance, and international career progression.'
      }
      image={bgImage}
      imageAlt={displayTitle}
      cardTag={meta.cardTag}
      cardTitle={meta.cardTitle}
      cardSubtitle={meta.cardSubtitle}
      actions={
        <>
          <a
            href="#courses-grid"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#0098D4] to-[#0F7BFF] hover:from-[#0085BA] hover:to-[#0066EB] text-white font-bold text-xs sm:text-sm shadow-md transition-all hover:scale-102"
          >
            <span>Explore Courses</span>
            <ArrowRight className="w-4 h-4" />
          </a>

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
