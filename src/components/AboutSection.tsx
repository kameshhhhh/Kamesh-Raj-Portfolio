import React from 'react';
import {
  CAREER_TIMELINE,
  SECTOR_EXPERIENCE,
  TOOLKIT_NAMES,
} from '../data/portfolioData';
import { Reveal } from './Reveal';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="border-b border-[#F4F0ED]/10 bg-[#050505] py-20 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        {/* Section kicker & headline */}
        <Reveal>
          <div className="flex flex-col justify-between gap-6 border-b border-[#F4F0ED]/10 pb-10 lg:flex-row lg:items-end">
            <div>
              <p className="text-xs font-medium tracking-widest text-[#FF3B0A] uppercase">
                About Me
              </p>
              <h2 className="mt-3 font-display text-4xl leading-[0.98] tracking-tight text-[#F4F0ED] sm:text-5xl lg:text-6xl text-balance">
                Strategy with creative instinct.{' '}
                <span className="font-editorial-italic font-normal text-[#FF3B0A]">
                  Execution backed by data.
                </span>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#9A948E]">
              7+ years across Dubai and Sri Lanka turning brand positioning into
              measurable traffic, viral social authority, and high-ticket sales.
            </p>
          </div>
        </Reveal>

        {/* Main 2-column editorial story + timeline */}
        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left column: Human narrative & sector footprint */}
          <div className="lg:col-span-5">
            <Reveal delayMs={60}>
              <div className="space-y-5 text-base leading-relaxed text-[#D0CAC4]">
                <p>
                  Over the past seven years, I have worked at the intersection of
                  brand storytelling and commercial performance—building digital
                  ecosystems for luxury automotive showrooms, bespoke timepiece houses,
                  fine jewelry labels, and international service brands.
                </p>
                <p>
                  From managing social media for{' '}
                  <span className="text-[#F4F0ED] font-medium">
                    Porsche Showroom Sri Lanka
                  </span>{' '}
                  to leading full-funnel campaigns at{' '}
                  <span className="text-[#F4F0ED] font-medium">
                    Pupil of Fate Motors
                  </span>{' '}
                  in Dubai, my work connects every creative touchpoint directly to
                  pipeline and revenue. Whether launching a supercar reveal, scaling
                  an Instagram presence past 280K followers, building a custom Shopify
                  storefront, or structuring a Klaviyo lead funnel, I build systems
                  where visual craft and analytics reinforce each other.
                </p>
                <p>
                  Beyond day-to-day campaign execution, I have hosted and marketed
                  flagship events including Dubai Fashion Week and exclusive
                  automotive launches, collaborated with supercar clubs and luxury
                  influencers, and managed high-value vehicle listings across Dubizzle
                  and JamesEdition.
                </p>
              </div>
            </Reveal>

            {/* Verified sector experience grid */}
            <Reveal delayMs={140}>
              <div className="mt-10 border-t border-[#F4F0ED]/10 pt-8">
                <h3 className="text-xs font-semibold tracking-widest text-[#9A948E] uppercase">
                  Freelance &amp; Full-Time Sector Footprint
                </h3>
                <div className="mt-5 grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-3">
                  {SECTOR_EXPERIENCE.map((sector) => (
                    <div key={sector.label}>
                      <div className="font-display text-3xl text-[#F4F0ED] tabular-nums">
                        {sector.count}
                      </div>
                      <div className="mt-0.5 text-xs text-[#9A948E]">
                        {sector.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right column: Work Experience Timeline */}
          <div className="lg:col-span-7">
            <Reveal delayMs={100}>
              <h3 className="text-xs font-semibold tracking-widest text-[#9A948E] uppercase">
                Work Experience
              </h3>
              <div className="mt-6 divide-y divide-[#F4F0ED]/10 border-t border-b border-[#F4F0ED]/10">
                {CAREER_TIMELINE.map((item) => (
                  <article
                    key={item.company}
                    className="group py-7 transition-colors hover:bg-[#111111]/60 sm:px-5"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div>
                        <span className="text-xs font-medium text-[#FF3B0A]">
                          {item.region}
                        </span>
                        <h4 className="mt-1 font-display text-2xl tracking-tight text-[#F4F0ED] sm:text-3xl">
                          {item.company}
                        </h4>
                      </div>
                      <span className="text-xs font-medium text-[#9A948E] tabular-nums">
                        {item.period}
                      </span>
                    </div>

                    <p className="mt-1 text-sm font-medium text-[#F4F0ED]/90">
                      {item.role}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#A8A29C]">
                      {item.summary}
                    </p>

                    <ul className="mt-4 space-y-1.5">
                      {item.highlights.map((hl) => (
                        <li
                          key={hl}
                          className="flex items-start gap-2.5 text-xs leading-relaxed text-[#D0CAC4]"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-1.5 h-1 w-1 shrink-0 bg-[#FF3B0A]"
                          />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </Reveal>

            {/* Technical Stack & Platforms (unboxed inline list) */}
            <Reveal delayMs={180}>
              <div className="mt-8 bg-[#111111] p-6 border border-[#F4F0ED]/10">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-xs font-semibold tracking-widest text-[#F4F0ED] uppercase">
                    Platforms, Analytics &amp; Creative Stack
                  </h3>
                  <span className="font-editorial-italic text-sm text-[#FF3B0A]">
                    Daily toolkit
                  </span>
                </div>
                <p className="mt-3 text-sm leading-loose text-[#A8A29C]">
                  {TOOLKIT_NAMES.map((tool, index) => (
                    <React.Fragment key={tool}>
                      <span className="text-[#E3DDD7]">{tool}</span>
                      {index < TOOLKIT_NAMES.length - 1 && (
                        <span className="mx-2 text-[#FF3B0A]" aria-hidden="true">
                          /
                        </span>
                      )}
                    </React.Fragment>
                  ))}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};
