import React, { useState, useRef } from 'react';
import { X, Mail } from 'lucide-react';

// Right-side hover stack (WhatsApp moved to standalone bottom-left button)
const socialItems = [
  {
    id: 'instagram',
    label: 'Instagram',
    href: 'https://www.instagram.com/mostservs/',
    bgStyle: {
      background:
        'radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285AEB 90%)',
    },
    icon: (
      <svg className="w-5 h-5 fill-current text-white" viewBox="0 0 24 24">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069Zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073Zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324Zm0 10.162a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881Z" />
      </svg>
    ),
  },
  {
    id: 'facebook',
    label: 'Facebook',
    href: 'https://www.facebook.com/MOSTservs',
    bgStyle: { background: '#1877F2' },
    icon: (
      <svg className="w-5 h-5 fill-current text-white" viewBox="0 0 24 24">
        <path d="M12 2.04c-5.5 0-10 4.49-10 10.02 0 5 3.66 9.15 8.44 9.9v-7H7.9v-2.9h2.54V9.85c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.23.19 2.23.19v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.45 2.9h-2.33v7a10 10 0 0 0 8.44-9.9c0-5.53-4.5-10.02-10-10.02Z" />
      </svg>
    ),
  },
  {
    id: 'x',
    label: 'X (Twitter)',
    href: 'https://x.com/MostServs',
    bgStyle: { background: '#0F172A' },
    icon: (
      <svg className="w-4 h-4 fill-current text-white" viewBox="0 0 24 24">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/company/most-services/posts/',
    bgStyle: { background: '#0A66C2' },
    icon: (
      <svg className="w-5 h-5 fill-current text-white" viewBox="0 0 24 24">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
      </svg>
    ),
  },
  {
    id: 'email',
    label: 'info@mostservs.com',
    href: 'mailto:info@mostservs.com',
    bgStyle: { background: 'linear-gradient(135deg, #0098D4 0%, #0F7BFF 100%)' },
    isMailto: true,
    icon: <Mail className="w-5 h-5 text-white" />,
  },
];

export default function FloatingSocialDock() {
  const [isOpen, setIsOpen] = useState(false);
  const closeTimerRef = useRef(null);

  const handleMouseEnter = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    setIsOpen(true);
  };

  const handleMouseLeave = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => {
      setIsOpen(false);
    }, 160);
  };

  const total = socialItems.length;

  return (
    <>
      {/* Bottom-Left Standalone Floating WhatsApp Button */}
      <a
        href="https://wa.me/923365555683"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp (+92 336 5555683)"
        title="WhatsApp +92 336 5555683"
        className="group fixed bottom-5 left-5 sm:bottom-6 sm:left-6 z-50 w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#20BD5A] text-white shadow-[0_10px_28px_rgba(37,211,102,0.45)] flex items-center justify-center transition-transform duration-200 hover:scale-108 ring-2 ring-white"
      >
        <svg className="w-7 h-7 fill-current text-white" viewBox="0 0 24 24">
          <path d="M20.52 3.48A11.82 11.82 0 0 0 12.07 0C5.53 0 .2 5.33.2 11.87c0 2.09.55 4.13 1.59 5.93L0 24l6.37-1.67a11.86 11.86 0 0 0 5.69 1.45h.01c6.54 0 11.87-5.33 11.87-11.87 0-3.17-1.24-6.15-3.42-8.43ZM12.07 21.78h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.78.99 1.01-3.68-.24-.38a9.85 9.85 0 0 1-1.51-5.25c0-5.44 4.43-9.87 9.88-9.87 2.64 0 5.12 1.03 6.98 2.9a9.82 9.82 0 0 1 2.89 6.98c0 5.45-4.43 9.9-9.83 9.9Zm5.42-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.64-2.05-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z" />
        </svg>

        <span className="hidden sm:block pointer-events-none absolute left-full ml-3 px-3 py-1.5 rounded-lg bg-[#070E1A] text-white text-xs font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all shadow-md">
          WhatsApp +92 336 5555683
        </span>
      </a>

      {/* Bottom-Right Brand-Matched Hover Social Dock */}
      <div
        className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-50 flex flex-col items-center"
        onMouseEnter={isOpen ? handleMouseEnter : undefined}
        onMouseLeave={handleMouseLeave}
      >
        {/* Expanded Social Icons Stack */}
        <div
          className={`flex flex-col items-center gap-2.5 mb-3 transition-all duration-200 ${
            isOpen ? 'pointer-events-auto' : 'pointer-events-none'
          }`}
        >
          {socialItems.map((item, idx) => {
            const reverseIdx = total - 1 - idx;
            const delayMs = isOpen ? reverseIdx * 35 : idx * 20;

            return (
              <a
                key={item.id}
                href={item.href}
                target={item.isMailto ? undefined : '_blank'}
                rel={item.isMailto ? undefined : 'noopener noreferrer'}
                aria-label={item.label}
                title={item.label}
                style={{
                  ...item.bgStyle,
                  transitionDelay: `${delayMs}ms`,
                }}
                className={`group relative w-12 h-12 rounded-full flex items-center justify-center shadow-[0_8px_20px_rgba(15,23,42,0.28)] hover:scale-110 transition-all duration-200 ${
                  isOpen
                    ? 'opacity-100 translate-y-0 scale-100'
                    : 'opacity-0 translate-y-5 scale-50'
                }`}
              >
                {item.icon}

                <span className="hidden sm:block pointer-events-none absolute right-full mr-3 px-2.5 py-1 rounded-lg bg-[#070E1A] text-white text-[11px] font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 translate-x-1 group-hover:translate-x-0 transition-all shadow-md">
                  {item.label}
                </span>
              </a>
            );
          })}
        </div>

        {/* Main Trigger Button in MOST Services Brand Palette (Cyan-Blue Gradient + Brand Amber Dot) */}
        <button
          type="button"
          onMouseEnter={handleMouseEnter}
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label={isOpen ? 'Close social channels' : 'Open social channels'}
          aria-expanded={isOpen}
          className="w-14 h-14 rounded-full bg-gradient-to-br from-[#0098D4] to-[#0F7BFF] ring-2 ring-white shadow-[0_10px_28px_rgba(15,123,255,0.45)] flex items-center justify-center cursor-pointer transition-transform duration-200 hover:scale-105 focus:outline-hidden relative"
        >
          {isOpen ? (
            <X className="w-6 h-6 text-white transition-transform duration-200" />
          ) : (
            <div className="relative flex items-center justify-center">
              <svg
                className="w-7 h-7 text-white"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
              </svg>
              {/* MOST Logo Warm Amber/Orange Indicator Dot */}
              <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-[#F59E0B] ring-2 ring-[#0F7BFF]" />
            </div>
          )}
        </button>
      </div>
    </>
  );
}
