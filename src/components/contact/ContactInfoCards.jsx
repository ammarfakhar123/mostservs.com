import React from 'react';
import { MapPin, Phone, Clock, MessageSquare } from 'lucide-react';
import { siteConfig } from '../../data/siteConfig';

export default function ContactInfoCards() {
  return (
    <section id="direct-channels" className="py-14 lg:py-16 bg-white border-b border-slate-200 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10">
          <div className="w-10 h-0.5 bg-[#0F7BFF] rounded-full mb-3" />
          <span className="block text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#0098D4] mb-1.5">
            DIRECT CHANNELS
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Enquiries &amp; Campus Support Lines
          </h2>
        </div>

        {/* Astutis 4-Column Vertical-Hairline Service Strip */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0">
          {/* Col 1: Address */}
          <div className="lg:pr-6 lg:border-r lg:border-slate-200 flex flex-col justify-between space-y-3">
            <div>
              <MapPin className="w-6 h-6 text-[#0F7BFF] mb-3" />
              <h3 className="text-base font-extrabold text-slate-900 mb-1.5">
                Head Office
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {siteConfig.address.full}
              </p>
            </div>
            <div className="text-xs font-bold text-[#0098D4]">
              Twin City Plaza • I-8 Markaz
            </div>
          </div>

          {/* Col 2: Phone */}
          <div className="lg:px-6 lg:border-r lg:border-slate-200 flex flex-col justify-between space-y-3">
            <div>
              <Phone className="w-6 h-6 text-[#0F7BFF] mb-3" />
              <h3 className="text-base font-extrabold text-slate-900 mb-1.5">
                Phone Enquiries
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-2">
                Direct desk for course admissions &amp; corporate advisory:
              </p>
              <a
                href={`tel:${siteConfig.phone}`}
                className="text-sm sm:text-base font-extrabold text-slate-900 hover:text-[#0F7BFF] transition-colors block"
              >
                {siteConfig.phoneDisplay}
              </a>
            </div>
            <div className="text-xs font-bold text-[#0098D4]">
              Official PTCL Landline
            </div>
          </div>

          {/* Col 3: WhatsApp */}
          <div className="lg:px-6 lg:border-r lg:border-slate-200 flex flex-col justify-between space-y-3">
            <div>
              <MessageSquare className="w-6 h-6 text-[#0F7BFF] mb-3" />
              <h3 className="text-base font-extrabold text-slate-900 mb-1.5">
                WhatsApp Lines
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-2">
                Admissions &amp; corporate coordinators:
              </p>
              <div className="space-y-1 text-sm font-extrabold text-slate-900">
                <a
                  href="https://wa.me/923365555683"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#0F7BFF] transition-colors block"
                >
                  0336 5555683
                </a>
                <a
                  href="https://wa.me/923365555628"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#0F7BFF] transition-colors block"
                >
                  0336 5555628
                </a>
              </div>
            </div>
            <div className="text-xs font-bold text-[#0098D4]">
              Instant Messaging Support
            </div>
          </div>

          {/* Col 4: Hours & Email */}
          <div className="lg:pl-6 flex flex-col justify-between space-y-3">
            <div>
              <Clock className="w-6 h-6 text-[#0F7BFF] mb-3" />
              <h3 className="text-base font-extrabold text-slate-900 mb-1.5">
                Hours &amp; Email
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-2">
                {siteConfig.businessHours.days}:
                <span className="block font-semibold text-slate-800">
                  {siteConfig.businessHours.hours} ({siteConfig.businessHours.timezone})
                </span>
              </p>
              <a
                href={`mailto:${siteConfig.email}`}
                className="text-xs sm:text-sm font-extrabold text-[#0F7BFF] hover:underline break-all block"
              >
                {siteConfig.email}
              </a>
            </div>
            <div className="text-xs font-bold text-[#0098D4]">
              7-Day WhatsApp Coverage
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
