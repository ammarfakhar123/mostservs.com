import React from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import PageHeroBanner from '../common/PageHeroBanner';
import { siteConfig } from '../../data/siteConfig';
import contactHeroImg from '../../assets/pages/contact-hero.jpg';

export default function ContactHero() {
  const whatsappUrl = siteConfig.getWhatsAppInquiryLink('Contact Page General Inquiry');

  return (
    <PageHeroBanner
      breadcrumbItems={[{ label: 'Contact Us' }]}
      eyebrow="Islamabad Admissions & Support"
      titlePrefix="Contact Us"
      titleHighlight="Today"
      subtitle="Whether you are an individual learner requesting syllabus specifications and cohort fees, or an employer planning workforce training, our Islamabad advisors are ready to assist."
      image={contactHeroImg}
      imageAlt="MOST Services Islamabad Admissions and Student Support"
      cardTag="I-8 Markaz Headquarters"
      cardTitle="Dedicated Academic Advisors"
      cardSubtitle="Response within 1 business day · Direct WhatsApp"
      actions={
        <>
          <a
            href="#contact-form"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#0098D4] to-[#0F7BFF] hover:from-[#0085BA] hover:to-[#0066EB] text-white font-bold text-xs sm:text-sm shadow-md transition-all hover:scale-102"
          >
            <span>Send Online Enquiry</span>
            <ArrowRight className="w-4 h-4" />
          </a>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs sm:text-sm transition-all hover:scale-102"
          >
            <MessageCircle className="w-4 h-4 text-[#0098D4]" />
            <span>WhatsApp Admissions</span>
          </a>
        </>
      }
    />
  );
}
