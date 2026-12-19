import React, { useEffect } from 'react';
import ContactHero from '../components/contact/ContactHero';
import CategoryStatsBar from '../components/category/CategoryStatsBar';
import ContactInfoCards from '../components/contact/ContactInfoCards';
import InteractiveContactForm from '../components/contact/InteractiveContactForm';
import DirectWhatsAppCard from '../components/contact/DirectWhatsAppCard';
import LocationMapCard from '../components/contact/LocationMapCard';

export default function ContactPage() {
  useEffect(() => {
    document.title = 'Contact Admissions & Advisory | MOST Services Pvt Ltd';
  }, []);

  return (
    <div className="bg-white">
      {/* 1. Astutis Photographic Split Hero */}
      <ContactHero />

      {/* 2. Astutis Full-Width Dark Value Strip */}
      <CategoryStatsBar />

      {/* 3. Astutis Focused Split Enquiry & Support Section (/contact blueprint) */}
      <section className="py-16 lg:py-20 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div className="lg:col-span-7">
              <InteractiveContactForm />
            </div>

            <div className="lg:col-span-5 space-y-6">
              <DirectWhatsAppCard />
              <LocationMapCard />
            </div>
          </div>
        </div>
      </section>

      {/* 4. Astutis 4-Column Direct Channels Strip */}
      <ContactInfoCards />
    </div>
  );
}
