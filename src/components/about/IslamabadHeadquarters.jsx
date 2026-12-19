import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Clock, MessageCircle } from 'lucide-react';
import { siteConfig } from '../../data/siteConfig';
import safetyInspectionImg from '../../assets/pages/about-islamabad-campus.jpg';

export default function IslamabadHeadquarters() {
  return (
    <section id="headquarters" className="py-16 lg:py-20 bg-white border-b border-slate-200 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Astutis "We're Here to Help" Circular-Masked Photo Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div>
              <div className="w-10 h-0.5 bg-[#0F7BFF] rounded-full mb-3" />
              <span className="block text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#0098D4] mb-1.5">
                ISLAMABAD HEADQUARTERS
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                We&apos;re Here to Help — Visit Our Campus
              </h2>
            </div>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Operating from the commercial hub of I-8 Markaz in Islamabad, our facility houses our academic admissions desk, learner counselling suites, corporate training rooms, and permanent verification registry.
            </p>

            <div className="space-y-3.5 pt-1 text-xs sm:text-sm text-slate-700">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#0F7BFF] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-900 block">Head Office Address:</strong>
                  <span>{siteConfig.address.full}</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#0098D4] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-900 block">Admissions &amp; Office Hours:</strong>
                  <span>
                    {siteConfig.businessHours.days}: {siteConfig.businessHours.hours} ({siteConfig.businessHours.timezone})
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#0F7BFF] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-900 block">Direct Landline:</strong>
                  <a href={`tel:${siteConfig.phone}`} className="hover:text-[#0F7BFF] font-semibold">
                    {siteConfig.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                to="/contact"
                className="px-6 py-2.5 rounded-full bg-gradient-to-r from-[#0098D4] to-[#0F7BFF] hover:from-[#0085BA] hover:to-[#0066EB] text-white text-xs sm:text-sm font-bold shadow-md transition-all"
              >
                Get in Touch
              </Link>

              <a
                href={siteConfig.getWhatsAppInquiryLink('Schedule Office Visit')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full border-2 border-slate-300 hover:border-[#0F7BFF] hover:bg-[#0F7BFF] text-slate-800 hover:text-white text-xs sm:text-sm font-bold transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Book Campus Appointment</span>
              </a>
            </div>
          </div>

          {/* Right Column: Astutis Circular-Masked Photo + Warm Amber Accent */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-72 h-72 sm:w-80 sm:h-80">
              <div className="w-full h-full rounded-full overflow-hidden border-4 border-slate-100 shadow-xl relative z-0">
                <img
                  src={safetyInspectionImg}
                  alt="MOST Services Islamabad Admissions Desk"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="absolute -bottom-3 -right-2 w-24 h-24 rounded-full bg-[#F59E0B] pointer-events-none z-10 shadow-md" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
