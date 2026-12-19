import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  MapPin,
  Phone,
  Mail,
  Linkedin,
  Instagram,
  Facebook,
  CheckCircle2,
} from 'lucide-react';
import { siteConfig } from '../../data/siteConfig';
import mostLogoImg from '../../assets/images/most-logo.png';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
  };

  return (
    <footer className="bg-white text-slate-700 border-t border-slate-200/80 pt-16 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top 5-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12">
          {/* Column 1: Brand Info & Contact */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-block">
              <img
                src={mostLogoImg}
                alt="MOST Services Pvt Ltd"
                className="h-11 w-auto object-contain"
              />
            </Link>

            <p className="text-sm text-slate-600 leading-relaxed max-w-sm">
              Professional health, safety and environmental training — accredited, expert-led, and delivered your way across 130+ countries.
            </p>

            {/* Contact Details */}
            <div className="space-y-2.5 text-xs sm:text-sm text-slate-600 pt-1">
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-slate-400 shrink-0" />
                <span>Islamabad, Pakistan</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-slate-400 shrink-0" />
                <a href="tel:+923365555683" className="hover:text-[#0F7BFF] transition-colors">
                  +923365555683
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-slate-400 shrink-0" />
                <a href="mailto:info@mostservs.com" className="hover:text-[#0F7BFF] transition-colors">
                  info@mostservs.com
                </a>
              </div>
            </div>

            {/* Follow Us Social Icons (4 Socials + WhatsApp) */}
            <div className="pt-3">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2.5">
                FOLLOW US
              </div>
              <div className="flex items-center gap-2">
                {/* LinkedIn */}
                <a
                  href="https://www.linkedin.com/company/most-services/posts/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="w-8 h-8 rounded-lg border border-slate-300 flex items-center justify-center text-slate-600 hover:text-[#0A66C2] hover:border-[#0A66C2] transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                </a>

                {/* Instagram */}
                <a
                  href="https://www.instagram.com/mostservs/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="w-8 h-8 rounded-lg border border-slate-300 flex items-center justify-center text-slate-600 hover:text-[#E4405F] hover:border-[#E4405F] transition-colors"
                >
                  <Instagram className="w-4 h-4" />
                </a>

                {/* X */}
                <a
                  href="https://x.com/MostServs"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="X"
                  className="w-8 h-8 rounded-lg border border-slate-300 flex items-center justify-center text-slate-600 hover:text-slate-900 hover:border-slate-900 transition-colors"
                >
                  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>

                {/* Facebook */}
                <a
                  href="https://www.facebook.com/MOSTservs"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="w-8 h-8 rounded-lg border border-slate-300 flex items-center justify-center text-slate-600 hover:text-[#1877F2] hover:border-[#1877F2] transition-colors"
                >
                  <Facebook className="w-4 h-4" />
                </a>

                {/* WhatsApp (+923365555683) */}
                <a
                  href="https://wa.me/923365555683"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  title="WhatsApp +923365555683"
                  className="w-8 h-8 rounded-lg border border-slate-300 flex items-center justify-center text-slate-600 hover:text-[#25D366] hover:border-[#25D366] transition-colors"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M20.52 3.48A11.82 11.82 0 0 0 12.07 0C5.53 0 .2 5.33.2 11.87c0 2.09.55 4.13 1.59 5.93L0 24l6.37-1.67a11.86 11.86 0 0 0 5.69 1.45h.01c6.54 0 11.87-5.33 11.87-11.87 0-3.17-1.24-6.15-3.42-8.43ZM12.07 21.78h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.78.99 1.01-3.68-.24-.38a9.85 9.85 0 0 1-1.51-5.25c0-5.44 4.43-9.87 9.88-9.87 2.64 0 5.12 1.03 6.98 2.9a9.82 9.82 0 0 1 2.89 6.98c0 5.45-4.43 9.9-9.83 9.9Zm5.42-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.64-2.05-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Qualifications & Courses */}
          <div className="lg:col-span-2 space-y-3">
            <ul className="space-y-2.5 text-xs text-slate-600">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                <Link to="/qualifications/hse" className="hover:text-[#0F7BFF] transition-colors">
                  NEBOSH Gen. Certificate
                </Link>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                <Link to="/qualifications/hse/othm-level-6" className="hover:text-[#0F7BFF] transition-colors">
                  NEBOSH Diploma
                </Link>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                <Link to="/qualifications/hse/iosh" className="hover:text-[#0F7BFF] transition-colors">
                  IOSH Managing Safely
                </Link>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                <Link to="/qualifications/hse/aosh" className="hover:text-[#0F7BFF] transition-colors">
                  ISEP Foundation Cert.
                </Link>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                <Link to="/qualifications/hse" className="hover:text-[#0F7BFF] transition-colors">
                  Pathways to Net Zero
                </Link>
                <span className="px-2 py-0.5 rounded-full bg-blue-100 text-[#0F7BFF] text-[10px] font-bold">
                  New
                </span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                <Link to="/qualifications/hse" className="hover:text-[#0F7BFF] transition-colors">
                  CDM Awareness
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Delivery Formats */}
          <div className="lg:col-span-2 space-y-3">
            <ul className="space-y-2.5 text-xs text-slate-600">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                <Link to="/qualifications" className="hover:text-[#0F7BFF] transition-colors">
                  Online Self-Paced
                </Link>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                <Link to="/qualifications" className="hover:text-[#0F7BFF] transition-colors">
                  Virtual Classroom
                </Link>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                <Link to="/workplace-training/customize-courses" className="hover:text-[#0F7BFF] transition-colors">
                  In-Company Training
                </Link>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                <Link to="/qualifications" className="hover:text-[#0F7BFF] transition-colors">
                  Blended Learning
                </Link>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                <Link to="/qualifications" className="hover:text-[#0F7BFF] transition-colors">
                  Distance Learning
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Corporate / Enterprise */}
          <div className="lg:col-span-2 space-y-3">
            <ul className="space-y-2.5 text-xs text-slate-600">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                <Link to="/workplace-training/consultation-services" className="hover:text-[#0F7BFF] transition-colors">
                  Team Training
                </Link>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                <Link to="/services" className="hover:text-[#0F7BFF] transition-colors">
                  Compliance Suite
                </Link>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                <Link to="/workplace-training/customize-courses" className="hover:text-[#0F7BFF] transition-colors">
                  Bespoke Programmes
                </Link>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                <Link to="/workplace-training/customize-courses" className="hover:text-[#0F7BFF] transition-colors">
                  Group Enrolment
                </Link>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                <Link to="/services" className="hover:text-[#0F7BFF] transition-colors">
                  LMS Integration
                </Link>
                <span className="px-2 py-0.5 rounded-full bg-blue-100 text-[#0F7BFF] text-[10px] font-bold">
                  New
                </span>
              </li>
            </ul>
          </div>

          {/* Column 5: Company */}
          <div className="lg:col-span-2 space-y-3">
            <ul className="space-y-2.5 text-xs text-slate-600">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                <Link to="/about-us" className="hover:text-[#0F7BFF] transition-colors">
                  About MostServs
                </Link>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                <Link to="/about-us" className="hover:text-[#0F7BFF] transition-colors">
                  Meet the Team
                </Link>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                <Link to="/about-us" className="hover:text-[#0F7BFF] transition-colors">
                  Accreditations
                </Link>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                <Link to="/about-us" className="hover:text-[#0F7BFF] transition-colors">
                  Blog &amp; Insights
                </Link>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                <Link to="/contact" className="hover:text-[#0F7BFF] transition-colors">
                  Careers
                </Link>
                <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-bold">
                  Hiring
                </span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                <Link to="/contact" className="hover:text-[#0F7BFF] transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Legal Links */}
        <div className="pt-6 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            &copy; 2026 MostServices Ltd. All rights reserved.
          </div>

          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <Link to="/about-us" className="hover:text-slate-900 transition-colors">
              Privacy Policy
            </Link>
            <Link to="/about-us" className="hover:text-slate-900 transition-colors">
              Terms &amp; Conditions
            </Link>
            <Link to="/about-us" className="hover:text-slate-900 transition-colors">
              Cookie Policy
            </Link>
            <Link to="/about-us" className="hover:text-slate-900 transition-colors">
              Accessibility
            </Link>
            <Link to="/qualifications" className="hover:text-slate-900 transition-colors">
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
