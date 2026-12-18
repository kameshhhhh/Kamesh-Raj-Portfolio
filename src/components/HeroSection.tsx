import React, { useEffect, useState } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { HERO_METRICS } from '../data/portfolioData';
import { SafeImage } from './SafeImage';

export const HeroSection: React.FC = () => {
  const [scrollOffset, setScrollOffset] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const onScroll = () => {
      const y = Math.min(window.scrollY, 600);
      setScrollOffset(y * 0.08);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#050505] pt-24 lg:pt-28"
    >
      {/* Subtle architectural radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-0 h-[540px] w-[540px] rounded-full bg-[#FF3B0A]/[0.07] blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-12 -left-32 h-[380px] w-[380px] rounded-full bg-[#F4F0ED]/[0.03] blur-[120px]"
      />

      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        {/* Split-screen editorial hero */}
        <div className="grid grid-cols-1 items-stretch gap-10 pb-12 lg:grid-cols-12 lg:gap-12 lg:pb-16">
          {/* Left column: Typographic hierarchy */}
          <div className="flex flex-col justify-between py-2 lg:col-span-7 lg:py-6">
            <div>
              {/* Unboxed metadata kicker */}
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium tracking-wide text-[#9A948E] sm:text-sm">
                <span className="text-[#F4F0ED]">Kamesh Raj</span>
                <span aria-hidden="true" className="text-[#FF3B0A]">
                  ·
                </span>
                <span>Digital Marketing Strategist &amp; Creative Professional</span>
                <span aria-hidden="true" className="text-[#FF3B0A]">
                  ·
                </span>
                <span>Dubai, UAE</span>
              </div>

              {/* Oversized editorial headline */}
              <h1 className="mt-7 font-display text-[clamp(2.85rem,6.4vw,5.75rem)] leading-[0.94] tracking-tight text-[#F4F0ED] text-balance">
                Building Brands.{' '}
                <span className="font-editorial-italic font-semibold text-[#FF3B0A] tracking-normal">
                  Creating Impact.
                </span>{' '}
                Driving Growth.
              </h1>

              {/* Compelling introduction */}
              <p className="mt-7 max-w-xl text-base leading-relaxed text-[#B8B2AC] sm:text-lg">
                Results-driven Senior Digital Marketing Specialist with over 7 years
                shaping high-converting campaigns, luxury social channels, and digital
                flagships across Dubai and international markets—spanning exotic
                automotive, bespoke watches, fine jewelry, and performance e-commerce.
              </p>

              {/* Primary + Secondary CTAs */}
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => scrollToSection('#work')}
                  className="inline-flex h-12 items-center gap-2.5 bg-[#FF3B0A] px-7 text-sm font-semibold tracking-wide text-[#F4F0ED] transition-colors duration-150 hover:bg-[#e23206] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF3B0A] whitespace-nowrap shrink-0"
                >
                  <span>View My Work</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={() => scrollToSection('#contact')}
                  className="inline-flex h-12 items-center gap-2 border border-[#F4F0ED]/25 bg-transparent px-7 text-sm font-semibold tracking-wide text-[#F4F0ED] transition-colors duration-150 hover:border-[#FF3B0A] hover:text-[#FF3B0A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF3B0A] whitespace-nowrap shrink-0"
                >
                  <span>Let&apos;s Work Together</span>
                </button>
              </div>
            </div>

            {/* Subtle scroll indicator */}
            <div className="mt-12 flex items-center gap-3 pt-4 lg:mt-16">
              <button
                type="button"
                onClick={() => scrollToSection('#about')}
                className="group inline-flex items-center gap-3 text-xs font-medium tracking-wider text-[#9A948E] transition-colors hover:text-[#F4F0ED]"
              >
                <span className="flex h-8 w-8 items-center justify-center border border-[#F4F0ED]/15 transition-colors group-hover:border-[#FF3B0A] group-hover:text-[#FF3B0A]">
                  <ArrowDown className="h-3.5 w-3.5" />
                </span>
                <span>Scroll to explore portfolio</span>
              </button>
            </div>
          </div>

          {/* Right column: Editorial portrait container matching height */}
          <div className="relative lg:col-span-5">
            <div
              className="relative h-[440px] w-full overflow-hidden border border-[#F4F0ED]/10 bg-[#050505] sm:h-[520px] lg:h-full lg:min-h-[560px]"
              style={{
                transform: `translate3d(0, ${scrollOffset * -0.35}px, 0)`,
              }}
            >
              <SafeImage
                src="/src/assets/images/kamesh_portrait_hd_1797599218986.jpg"
                alt="Kamesh Raj — Senior Digital Marketing Specialist studio portrait"
                className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-[1.02]"
                fallbackTitle="Kamesh Raj"
                fallbackSubtitle="Digital Marketing Strategist · Dubai, UAE"
              />
              {/* Measured contrast scrim at bottom */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505]/90 via-[#050505]/20 to-transparent"
              />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                <div>
                  <p className="font-editorial-italic text-lg text-[#FF3B0A]">
                    Dubai &amp; Global Markets
                  </p>
                  <p className="text-sm font-medium text-[#F4F0ED]">
                    Luxury · Automotive · Performance Growth
                  </p>
                </div>
                <span className="text-xs font-medium text-[#A8A29C] tabular-nums">
                  7+ Yrs
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width verified metrics row below the hero split */}
        <div className="grid grid-cols-2 border-t border-b border-[#F4F0ED]/10 sm:grid-cols-3 lg:grid-cols-5">
          {HERO_METRICS.map((metric, idx) => (
            <div
              key={metric.label}
              className={`px-4 py-6 sm:px-6 ${
                idx < HERO_METRICS.length - 1
                  ? 'border-b border-[#F4F0ED]/10 sm:border-b-0 sm:border-r'
                  : ''
              }`}
            >
              <div className="font-display text-3xl tracking-tight text-[#F4F0ED] tabular-nums sm:text-4xl">
                {metric.value}
              </div>
              <div className="mt-1 text-xs font-medium text-[#9A948E]">
                {metric.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Subtle animated editorial marquee divider */}
      <div className="overflow-hidden border-b border-[#F4F0ED]/10 bg-[#111111]/60 py-3.5">
        <div className="animate-marquee items-center gap-8 text-xs font-medium tracking-[0.18em] text-[#9A948E] uppercase">
          {[0, 1].map((loop) => (
            <div key={loop} className="flex items-center gap-8 pr-8">
              <span>Digital Strategy</span>
              <span className="text-[#FF3B0A]" aria-hidden="true">
                ·
              </span>
              <span>Automotive &amp; Luxury</span>
              <span className="text-[#FF3B0A]" aria-hidden="true">
                ·
              </span>
              <span>Meta &amp; Google Ads</span>
              <span className="text-[#FF3B0A]" aria-hidden="true">
                ·
              </span>
              <span>Shopify &amp; WordPress</span>
              <span className="text-[#FF3B0A]" aria-hidden="true">
                ·
              </span>
              <span>Klaviyo Funnels</span>
              <span className="text-[#FF3B0A]" aria-hidden="true">
                ·
              </span>
              <span>Creative Production</span>
              <span className="text-[#FF3B0A]" aria-hidden="true">
                ·
              </span>
              <span>Dubai · United Kingdom · Sri Lanka · Egypt</span>
              <span className="text-[#FF3B0A]" aria-hidden="true">
                ·
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
