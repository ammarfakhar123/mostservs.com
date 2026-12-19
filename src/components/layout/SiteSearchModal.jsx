import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  X,
  ArrowRight,
  GraduationCap,
  Layers,
  FileText,
  Sparkles,
  ShieldCheck,
  Briefcase,
  Building2,
} from 'lucide-react';
import { coursesData } from '../../data/coursesData';
import { categoriesData } from '../../data/categoriesData';

const sitePages = [
  {
    type: 'Page',
    title: 'All Qualifications Hub',
    subtitle: 'Browse all HSE, IT, Cybersecurity & Management qualifications',
    href: '/qualifications',
    keywords: 'qualifications courses diplomas certificates hub',
  },
  {
    type: 'Workplace',
    title: 'Customised Corporate Courses',
    subtitle: 'Tailored training programmes for your workforce',
    href: '/workplace-training/customized-courses',
    keywords: 'customised customized corporate workplace training bespoke',
  },
  {
    type: 'Workplace',
    title: 'HSE & Corporate Consultation Services',
    subtitle: 'Audits, ISO gap analysis, and workplace advisory',
    href: '/workplace-training/consultation-services',
    keywords: 'consultation advisory audits iso risk assessment workplace',
  },
  {
    type: 'Workplace',
    title: 'Workplace Training FAQs',
    subtitle: 'Frequently asked questions for corporate clients',
    href: '/workplace-training/faqs',
    keywords: 'faqs questions workplace corporate training',
  },
  {
    type: 'Service',
    title: 'Corporate Services',
    subtitle: 'Enterprise training, ISO certification & advisory solutions',
    href: '/services',
    keywords: 'services corporate consultancy iso certification',
  },
  {
    type: 'Service',
    title: 'Tax & SECP Registration',
    subtitle: 'Company registration, FBR NTN, tax filing & corporate compliance',
    href: '/tax-secp',
    keywords: 'tax secp fbr ntn company registration pvt ltd compliance',
  },
  {
    type: 'Service',
    title: 'Certificate Verification',
    subtitle: 'Verify authenticity of MOST Services & awarding body certificates',
    href: '/certificate-verification',
    keywords: 'certificate verification verify authenticity registry',
  },
  {
    type: 'Page',
    title: 'About MOST Services',
    subtitle: 'Our mission, accreditations, and Islamabad headquarters',
    href: '/about-us',
    keywords: 'about us company mission vision islamabad hq',
  },
  {
    type: 'Page',
    title: 'Contact Us',
    subtitle: 'Speak with an advisor, WhatsApp, or submit an enquiry',
    href: '/contact',
    keywords: 'contact email phone whatsapp address enquiry advisor',
  },
];

const quickTags = [
  'OTHM',
  'IOSH',
  'Cybersecurity',
  'Python',
  'Tax & SECP',
  'Customised Courses',
  'Certificate Verification',
];

const featuredShortcuts = [
  {
    title: 'HSE Qualifications',
    desc: 'OTHM, IOSH, AOSH & ICTQual',
    href: '/qualifications/hse',
    icon: ShieldCheck,
  },
  {
    title: 'IT & Cybersecurity',
    desc: 'Python, Cloud & Ethical Hacking',
    href: '/qualifications/it-cyber',
    icon: GraduationCap,
  },
  {
    title: 'Customised Training',
    desc: 'Corporate workforce cohorts',
    href: '/workplace-training/customized-courses',
    icon: Briefcase,
  },
  {
    title: 'Tax & SECP Advisory',
    desc: 'Company registration & FBR filing',
    href: '/tax-secp',
    icon: Building2,
  },
];

export default function SiteSearchModal({ isOpen, onClose }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);
  const navigate = useNavigate();

  const searchIndex = useMemo(() => {
    const courseItems = Object.values(coursesData).map((c) => ({
      type: 'Course',
      title: c.title,
      subtitle: `${c.awardingBody || c.categoryName}${c.level ? ` · ${c.level}` : ''}`,
      href: `/qualifications/${c.categorySlug}/${c.slug}`,
      searchable: [
        c.title,
        c.shortTitle,
        c.awardingBody,
        c.categoryName,
        c.level,
        c.overview,
        ...(c.modules || []).map((m) => m.title),
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase(),
    }));

    const categoryItems = Object.values(categoriesData).map((cat) => ({
      type: 'Category',
      title: cat.title,
      subtitle: cat.categoryTag || cat.shortTitle,
      href: `/qualifications/${cat.slug}`,
      searchable: [cat.title, cat.shortTitle, cat.categoryTag, cat.intro]
        .filter(Boolean)
        .join(' ')
        .toLowerCase(),
    }));

    const pageItems = sitePages.map((p) => ({
      ...p,
      searchable: `${p.title} ${p.subtitle} ${p.keywords}`.toLowerCase(),
    }));

    return [...courseItems, ...categoryItems, ...pageItems];
  }, []);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const results = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return [];
    const tokens = trimmed.split(/\s+/);
    return searchIndex
      .filter((item) => tokens.every((t) => item.searchable.includes(t)))
      .slice(0, 12);
  }, [query, searchIndex]);

  if (!isOpen) return null;

  const handleSelect = (href) => {
    onClose();
    navigate(href);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (results.length > 0) {
      handleSelect(results[0].href);
    }
  };

  const getTypeIcon = (type) => {
    if (type === 'Course') return <GraduationCap className="w-4 h-4 text-[#0098D4]" />;
    if (type === 'Category') return <Layers className="w-4 h-4 text-[#0F7BFF]" />;
    return <FileText className="w-4 h-4 text-slate-500" />;
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#070E1A]/70 backdrop-blur-sm px-4 pt-14 sm:pt-20"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Search MOST Services"
    >
      <div
        className="w-full max-w-2xl bg-white rounded-3xl shadow-[0_24px_70px_rgba(7,14,26,0.45)] border border-slate-200/80 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Clean Light Search Header */}
        <form
          onSubmit={handleFormSubmit}
          className="bg-white px-5 sm:px-6 py-4 flex items-center gap-3 border-b border-slate-100"
        >
          <div className="flex-1 flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-slate-50 border border-slate-200/80 focus-within:bg-white focus-within:border-[#0098D4] focus-within:ring-4 focus-within:ring-[#0098D4]/10 transition-all">
            <Search className="w-4 h-4 text-[#0098D4] shrink-0" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search courses, OTHM, IOSH, Cybersecurity, Tax & SECP..."
              className="w-full bg-transparent text-sm sm:text-[15px] text-slate-900 placeholder:text-slate-400 border-0 outline-none focus:outline-none focus:ring-0"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="text-xs font-semibold text-slate-400 hover:text-slate-700 px-2 py-0.5 rounded-md hover:bg-slate-100 transition-colors cursor-pointer shrink-0"
              >
                Clear
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="w-9 h-9 rounded-xl bg-slate-100 hover:bg-slate-200/80 text-slate-500 hover:text-slate-800 flex items-center justify-center transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </form>

        {/* Results / Discovery Body */}
        <div className="max-h-[62vh] overflow-y-auto p-5 sm:p-6 bg-white">
          {!query.trim() ? (
            <div className="space-y-6">
              {/* Popular Searches */}
              <div className="space-y-3">
                <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400">
                  <Sparkles className="w-3.5 h-3.5 text-[#0098D4]" />
                  <span>Popular Searches</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {quickTags.map((tag) => (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => setQuery(tag)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-slate-50 hover:bg-[#0098D4]/10 text-slate-700 hover:text-[#0098D4] border border-slate-200 hover:border-[#0098D4]/40 text-xs font-semibold transition-all cursor-pointer"
                    >
                      <Search className="w-3 h-3 opacity-60" />
                      <span>{tag}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Quick Explore Shortcuts */}
              <div className="space-y-3 pt-1 border-t border-slate-100">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400 pt-2">
                  Quick Explore
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {featuredShortcuts.map((item) => {
                    const Icon = item.icon;
                    return (
                      <button
                        key={item.href}
                        type="button"
                        onClick={() => handleSelect(item.href)}
                        className="group flex items-center justify-between gap-3 p-3 rounded-2xl border border-slate-150 bg-slate-50/70 hover:bg-white hover:border-[#0098D4]/50 hover:shadow-[0_6px_20px_rgba(0,152,212,0.1)] transition-all text-left cursor-pointer"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-9 h-9 rounded-xl bg-white border border-slate-200/80 group-hover:bg-gradient-to-br group-hover:from-[#0098D4] group-hover:to-[#0F7BFF] group-hover:border-transparent text-[#0098D4] group-hover:text-white flex items-center justify-center shrink-0 transition-all">
                            <Icon className="w-4 h-4" />
                          </div>
                          <div className="min-w-0">
                            <div className="text-xs sm:text-[13px] font-bold text-[#070E1A] group-hover:text-[#0F7BFF] truncate">
                              {item.title}
                            </div>
                            <div className="text-[11px] text-slate-500 truncate">
                              {item.desc}
                            </div>
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-[#0F7BFF] group-hover:translate-x-0.5 transition-all shrink-0" />
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          ) : results.length === 0 ? (
            <div className="py-10 text-center space-y-2.5">
              <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
                <Search className="w-5 h-5" />
              </div>
              <p className="text-sm font-bold text-slate-800">
                No results found for &ldquo;{query}&rdquo;
              </p>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                Try searching for OTHM, IOSH, ICTQual, Cybersecurity, Python, Tax &amp; SECP, or Verification.
              </p>
            </div>
          ) : (
            <div className="space-y-1.5">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400 px-2 pb-1.5">
                {results.length} {results.length === 1 ? 'Match Found' : 'Matches Found'}
              </p>
              {results.map((item) => (
                <button
                  key={`${item.type}-${item.href}-${item.title}`}
                  type="button"
                  onClick={() => handleSelect(item.href)}
                  className="w-full text-left flex items-center justify-between gap-3 px-3.5 py-3 rounded-2xl border border-transparent hover:border-[#0098D4]/30 hover:bg-slate-50 transition-all group cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-xl bg-slate-100 group-hover:bg-[#0098D4]/10 flex items-center justify-center shrink-0 transition-colors">
                      {getTypeIcon(item.type)}
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-[#070E1A] group-hover:text-[#0F7BFF] truncate">
                          {item.title}
                        </span>
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#0098D4]/10 text-[#0098D4] shrink-0">
                          {item.type}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 truncate mt-0.5">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-[#0F7BFF] group-hover:translate-x-0.5 shrink-0 transition-all" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Clean Footer Hint Bar */}
        <div className="bg-slate-50 border-t border-slate-100 px-5 sm:px-6 py-2.5 flex items-center justify-between text-[11px] text-slate-400">
          <div className="flex items-center gap-3">
            <span>
              <kbd className="px-1.5 py-0.5 rounded bg-white border border-slate-200 text-slate-600 font-semibold text-[10px]">
                Enter
              </kbd>{' '}
              to open
            </span>
            <span>
              <kbd className="px-1.5 py-0.5 rounded bg-white border border-slate-200 text-slate-600 font-semibold text-[10px]">
                Esc
              </kbd>{' '}
              to close
            </span>
          </div>
          <span className="font-semibold text-slate-500">MOST Services Search</span>
        </div>
      </div>
    </div>
  );
}
