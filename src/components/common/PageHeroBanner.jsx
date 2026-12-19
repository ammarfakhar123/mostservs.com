import React from 'react';
import Breadcrumb from '../layout/Breadcrumb';
import { RevealOnScroll } from '../animation';

export default function PageHeroBanner({
  breadcrumbItems = [],
  eyebrow,
  titlePrefix,
  titleHighlight,
  titleSuffix,
  subtitle,
  image,
  imageAlt,
  cardTag,
  cardTitle,
  cardSubtitle,
  actions,
}) {
  return (
    <section className="relative bg-white border-b border-slate-100 overflow-hidden pt-10 pb-16 lg:pt-16 lg:pb-24 lg:min-h-[calc(100vh-80px)] flex items-center">
      {/* Subtle brand ambient glow in top-right corner */}
      <div
        className="absolute -top-24 -right-24 w-[420px] h-[420px] rounded-full pointer-events-none opacity-45"
        style={{
          background:
            'radial-gradient(circle, rgba(0,152,212,0.12) 0%, rgba(15,123,255,0.05) 45%, transparent 72%)',
        }}
      />

      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {breadcrumbItems.length > 0 && (
          <div className="mb-5">
            <Breadcrumb isDark={false} items={breadcrumbItems} />
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Eyebrow, Heading, Subtitle & Actions */}
          <div className="lg:col-span-7 space-y-5">
            {eyebrow && (
              <RevealOnScroll animation="fade-up" delay={0}>
                <div className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-[#0098D4]/10 border border-[#0098D4]/20 text-[#0082B8] text-xs font-bold tracking-wide">
                  {eyebrow}
                </div>
              </RevealOnScroll>
            )}

            <RevealOnScroll animation="fade-up" delay={50}>
              <h1 className="text-3xl sm:text-4xl lg:text-[46px] font-extrabold tracking-tight text-[#070E1A] leading-[1.1]">
                {titlePrefix ? <>{titlePrefix} </> : null}
                {titleHighlight ? (
                  <span className="bg-gradient-to-r from-[#0098D4] to-[#0F7BFF] bg-clip-text text-transparent">
                    {titleHighlight}
                  </span>
                ) : null}
                {titleSuffix ? <> {titleSuffix}</> : null}
              </h1>
            </RevealOnScroll>

            {subtitle && (
              <RevealOnScroll animation="fade-up" delay={100}>
                <p className="text-sm sm:text-base text-slate-600 max-w-xl leading-relaxed">
                  {subtitle}
                </p>
              </RevealOnScroll>
            )}

            {actions && (
              <RevealOnScroll animation="fade-up" delay={140}>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  {actions}
                </div>
              </RevealOnScroll>
            )}
          </div>

          {/* Right Column: Rounded Photographic Card with Dark Navy Atmospheric Overlay */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <RevealOnScroll animation="zoom-in" delay={90} className="w-full max-w-[470px]">
              <div className="relative w-full rounded-3xl overflow-hidden bg-[#070E1A] border border-slate-200/80 shadow-[0_18px_45px_rgba(7,14,26,0.12)] group">
                <div className="relative h-60 sm:h-68 lg:h-[290px] w-full overflow-hidden">
                  <img
                    src={image}
                    alt={imageAlt || cardTitle || titleHighlight || 'MOST Services'}
                    fetchPriority="high"
                    decoding="async"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  />

                  {/* Matching Dark Navy-Blue Atmospheric Gradient Overlay */}
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(12, 35, 58, 0.36) 0%, rgba(10, 25, 44, 0.54) 50%, rgba(7, 14, 26, 0.86) 80%, rgba(7, 14, 26, 0.96) 100%)',
                    }}
                  />

                  {/* Subtle Top-Left Frosted Pill (Sub-Page Distinction) */}
                  {cardTag && (
                    <div className="absolute top-4 left-4">
                      <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#070E1A]/75 backdrop-blur-xs border border-white/15 text-[11px] font-semibold text-white/95">
                        {cardTag}
                      </span>
                    </div>
                  )}

                  {/* Bottom-Left Card Caption */}
                  {(cardTitle || cardSubtitle) && (
                    <div className="absolute bottom-5 left-5 right-5">
                      {cardTitle && (
                        <h3 className="text-white font-bold text-base sm:text-lg leading-snug">
                          {cardTitle}
                        </h3>
                      )}
                      {cardSubtitle && (
                        <p className="text-xs text-[#38BDF8] font-medium mt-1">
                          {cardSubtitle}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </div>
    </section>
  );
}
