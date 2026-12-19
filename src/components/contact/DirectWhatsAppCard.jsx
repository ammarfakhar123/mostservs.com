import React from 'react';
import { MessageCircle, ArrowRight } from 'lucide-react';
import { siteConfig } from '../../data/siteConfig';

export default function DirectWhatsAppCard() {
  return (
    <div className="bg-[#0B1120] rounded-2xl p-7 sm:p-8 text-white border border-slate-800 shadow-lg">
      <div className="w-10 h-0.5 bg-[#0F7BFF] rounded-full mb-3" />
      <span className="text-[11px] uppercase tracking-[0.14em] font-extrabold text-[#0098D4] block mb-1.5">
        INSTANT ADMISSIONS HELPDESK
      </span>
      <h3 className="text-xl sm:text-2xl font-extrabold text-white mb-3">
        Connect Directly via WhatsApp
      </h3>
      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-6">
        Need rapid answers on entry requirements, confirmed fee schedules, or syllabus documents? Our academic advisors are available to assist.
      </p>

      <div className="space-y-3 mb-6">
        <a
          href="https://wa.me/923365555683?text=Hello%20MOST%20Services,%20I%20would%20like%20to%20enquire%20about%20admissions."
          target="_blank"
          rel="noopener noreferrer"
          className="p-4 rounded-xl bg-white/[0.06] hover:bg-white/10 border border-white/10 flex items-center justify-between group transition-all"
        >
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-[#0F7BFF]/20 text-[#0098D4] flex items-center justify-center">
              <MessageCircle className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs text-slate-400">Admissions &amp; Student Advisory</div>
              <div className="text-sm font-bold text-white">0336 5555683</div>
            </div>
          </div>
          <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-white group-hover:translate-x-1 transition-all" />
        </a>

        <a
          href="https://wa.me/923365555628?text=Hello%20MOST%20Services,%20I%20would%20like%20to%20enquire%20about%20corporate%20training%20or%20SECP%20services."
          target="_blank"
          rel="noopener noreferrer"
          className="p-4 rounded-xl bg-white/[0.06] hover:bg-white/10 border border-white/10 flex items-center justify-between group transition-all"
        >
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-[#0098D4]/20 text-[#0098D4] flex items-center justify-center">
              <MessageCircle className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs text-slate-400">Corporate &amp; SECP Advisory</div>
              <div className="text-sm font-bold text-white">0336 5555628</div>
            </div>
          </div>
          <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-white group-hover:translate-x-1 transition-all" />
        </a>
      </div>

      <div className="pt-4 border-t border-white/10 text-xs text-slate-400">
        Office Landline: <strong className="text-white">{siteConfig.phoneDisplay}</strong>
      </div>
    </div>
  );
}
