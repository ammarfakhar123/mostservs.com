import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import PageHeroBanner from '../common/PageHeroBanner';
import { siteConfig } from '../../data/siteConfig';
import aboutHeroImg from '../../assets/pages/about-hero.jpg';

export default function AboutHero() {
  const whatsappUrl = siteConfig.getWhatsAppInquiryLink('General Inquiry - About Us');

  return (
    <PageHeroBanner
      breadcrumbItems={[{ label: 'About Us' }]}
      eyebrow="Approved UK Qualification Centre"
      titlePrefix="We Are"
      titleHighlight="MOST Services."
      subtitle="MOST Services Pvt Ltd is an accredited provider of regulated UK professional qualifications, corporate workplace safety training, and statutory compliance solutions headquartered in Islamabad, Pakistan."
      image={aboutHeroImg}
      imageAlt="MOST Services Headquarters and Professional Team"
      cardTag="SECP Registered: 0184424"
      cardTitle="30K+ Qualified Learners Worldwide"
      cardSubtitle="30+ Active Countries · 98% Customer Satisfaction"
      actions={
        <>
          <Link
            to="/qualifications"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#0098D4] to-[#0F7BFF] hover:from-[#0085BA] hover:to-[#0066EB] text-white font-bold text-xs sm:text-sm shadow-md transition-all hover:scale-102"
          >
            <span>Explore Qualifications</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs sm:text-sm transition-all hover:scale-102"
          >
            <MessageCircle className="w-4 h-4 text-[#0098D4]" />
            <span>Speak With Us</span>
          </a>
        </>
      }
    />
  );
}
