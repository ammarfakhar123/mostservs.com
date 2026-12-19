import React, { useEffect, useState } from 'react';
import { Mail, MessageCircle, ShieldAlert, X } from 'lucide-react';
import { siteConfig } from '../../data/siteConfig';

export default function DailyLimitModal() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onLimitReached = () => setOpen(true);
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('most:rate-limit-reached', onLimitReached);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('most:rate-limit-reached', onLimitReached);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  if (!open) return null;

  const mailtoHref = `mailto:${siteConfig.email}?subject=${encodeURIComponent(
    'Direct Enquiry — MOST Services Pvt Ltd'
  )}`;
  const whatsappUrl = siteConfig.getWhatsAppInquiryLink('Direct Enquiry');

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#070E1A]/65 backdrop-blur-xs px-4"
      onClick={() => setOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-label="Daily Enquiry Limit Reached"
    >
      <div
        className="w-full max-w-md bg-white rounded-3xl shadow-2xl border border-slate-200 p-6 sm:p-8 relative text-center space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Close popup"
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="w-14 h-14 rounded-2xl bg-amber-50 border border-amber-200 text-amber-600 flex items-center justify-center mx-auto">
          <ShieldAlert className="w-7 h-7" />
        </div>

        <div className="space-y-1.5">
          <h3 className="text-xl font-extrabold text-[#070E1A] tracking-tight">
            Daily Limit Reached
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            To prevent spam, we allow up to <strong>3 form submissions per day</strong> from the same IP address. Please email us directly or message us on WhatsApp for immediate assistance.
          </p>
        </div>

        <div className="pt-2 space-y-2.5">
          <a
            href={mailtoHref}
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-[#0098D4] to-[#0F7BFF] hover:from-[#0085BA] hover:to-[#0066EB] text-white text-sm font-bold shadow-md transition-all"
          >
            <Mail className="w-4 h-4" />
            <span>Email Us — {siteConfig.email}</span>
          </a>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-slate-100 hover:bg-slate-200/80 text-slate-800 text-sm font-bold transition-colors"
          >
            <MessageCircle className="w-4 h-4 text-[#25D366]" />
            <span>Chat on WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
}
