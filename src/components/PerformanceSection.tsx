import React, { useState } from 'react';
import { PERFORMANCE_BLUEPRINTS } from '../data/portfolioData';
import { Reveal } from './Reveal';
import { SafeImage } from './SafeImage';

const PERFORMANCE_CAPABILITIES = [
  'Meta Ads',
  'Google Ads',
  'Lead Generation Campaigns',
  'Retargeting',
  'Conversion Optimisation',
  'Email Marketing',
  'Automated Funnels',
  'Campaign Strategy',
];

const FUNNEL_STAGES = [
  {
    step: '01',
    stage: 'Creative Hook & Acquisition',
    channels: 'Meta Reels · Instagram Explore · Google Search',
    detail:
      'High-contrast video and carousel hooks engineered to stop target buyers in Dubai, UAE and international markets.',
  },
  {
    step: '02',
    stage: 'Qualification & Capture',
    channels: 'Multi-Step Meta Lead Forms · Landing Pages',
    detail:
      'Qualifying questions and pre-filled instant forms that capture verified leads while filtering low-intent clicks.',
  },
  {
    step: '03',
    stage: 'Automated Follow-Up',
    channels: 'Klaviyo Triggers · Day-0 Email & Retargeting',
    detail:
      'Real-time webhook sync fires personalized Day-0 Klaviyo sequences and dynamic retargeting ads automatically.',
  },
  {
    step: '04',
    stage: 'Commercial Revenue',
    channels: 'Showroom Bookings · E-commerce Checkout',
    detail:
      'Disciplined attribution linking ad spend to closed deals—proven by AED 2M revenue on an AED 50K campaign budget.',
  },
];

export const PerformanceSection: React.FC = () => {
  const [activeId, setActiveId] = useState(PERFORMANCE_BLUEPRINTS[0].id);
  const activeBlueprint =
    PERFORMANCE_BLUEPRINTS.find((b) => b.id === activeId) ||
    PERFORMANCE_BLUEPRINTS[0];

  return (
    <section
      id="performance"
      className="border-b border-[#F4F0ED]/10 bg-[#050505] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 border-b border-[#F4F0ED]/10 pb-10 lg:flex-row lg:items-end">
            <div>
              <p className="text-xs font-medium tracking-widest text-[#FF3B0A] uppercase">
                Performance Marketing
              </p>
              <h2 className="mt-3 font-display text-4xl leading-[0.98] tracking-tight text-[#F4F0ED] sm:text-5xl lg:text-6xl text-balance">
                Creative Precision.{' '}
                <span className="font-editorial-italic font-normal text-[#FF3B0A]">
                  Commercial Returns.
                </span>
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#9A948E] lg:max-w-md lg:justify-end">
              {PERFORMANCE_CAPABILITIES.map((cap, idx) => (
                <React.Fragment key={cap}>
                  <span className="text-[#D0CAC4]">{cap}</span>
                  {idx < PERFORMANCE_CAPABILITIES.length - 1 && (
                    <span className="text-[#FF3B0A]" aria-hidden="true">
                      ·
                    </span>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Funnel Architecture Strip */}
        <Reveal delayMs={60}>
          <div className="mt-10 grid grid-cols-1 gap-px bg-[#F4F0ED]/10 border border-[#F4F0ED]/10 sm:grid-cols-2 lg:grid-cols-4">
            {FUNNEL_STAGES.map((item) => (
              <div key={item.step} className="bg-[#0B0B0B] p-6">
                <div className="flex items-center justify-between">
                  <span className="font-display text-2xl text-[#FF3B0A] tabular-nums">
                    {item.step}
                  </span>
                  <span className="text-[11px] text-[#9A948E]">
                    Funnel Stage
                  </span>
                </div>
                <h3 className="mt-3 font-display text-xl tracking-tight text-[#F4F0ED]">
                  {item.stage}
                </h3>
                <p className="mt-1 text-xs font-medium text-[#FF3B0A]">
                  {item.channels}
                </p>
                <p className="mt-3 text-xs leading-relaxed text-[#A8A29C]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Interactive Campaign Blueprint Explorer */}
        <Reveal delayMs={100}>
          <div className="mt-10 border border-[#F4F0ED]/12 bg-[#111111] p-6 sm:p-8">
            {/* Blueprint Selector Tabs */}
            <div
              role="tablist"
              aria-label="Campaign blueprints"
              className="flex flex-wrap items-center gap-2 border-b border-[#F4F0ED]/10 pb-6"
            >
              {PERFORMANCE_BLUEPRINTS.map((bp) => {
                const active = bp.id === activeBlueprint.id;
                return (
                  <button
                    key={bp.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveId(bp.id)}
                    className={`px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#FF3B0A] text-[#F4F0ED]'
                        : 'bg-[#050505] text-[#A8A29C] border border-[#F4F0ED]/10 hover:text-[#F4F0ED]'
                    }`}
                  >
                    {bp.title}
                  </button>
                );
              })}
            </div>

            <div className="mt-8 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
              {/* Left: Campaign Visual Preview */}
              <div className="lg:col-span-7">
                {activeBlueprint.secondaryImages ? (
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {activeBlueprint.secondaryImages.map((img, i) => (
                      <div
                        key={img}
                        className="overflow-hidden border border-[#F4F0ED]/10 bg-[#050505] p-1.5"
                      >
                        <SafeImage
                          src={img}
                          alt={`Meta Lead Form step ${i + 1}`}
                          className="w-full object-cover"
                          fallbackTitle={`Step ${i + 1}`}
                        />
                        <div className="mt-1.5 text-center text-[11px] text-[#9A948E] tabular-nums">
                          Step 0{i + 1}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="overflow-hidden border border-[#F4F0ED]/10 bg-[#050505]">
                    <SafeImage
                      src={activeBlueprint.image}
                      alt={activeBlueprint.title}
                      className="w-full object-contain max-h-[440px]"
                      fallbackTitle={activeBlueprint.title}
                    />
                  </div>
                )}
              </div>

              {/* Right: Strategy & Mechanics */}
              <div className="lg:col-span-5">
                <div className="text-xs font-medium text-[#FF3B0A]">
                  {activeBlueprint.channel}
                </div>
                <h3 className="mt-2 font-display text-3xl tracking-tight text-[#F4F0ED]">
                  {activeBlueprint.title}
                </h3>
                <p className="mt-1 text-xs text-[#9A948E]">
                  Objective: {activeBlueprint.objective}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-[#D0CAC4]">
                  {activeBlueprint.description}
                </p>

                <div className="mt-6 border-t border-[#F4F0ED]/10 pt-5">
                  <h4 className="text-xs font-semibold tracking-widest text-[#9A948E] uppercase">
                    Campaign Mechanics
                  </h4>
                  <ul className="mt-3 space-y-2.5">
                    {activeBlueprint.mechanics.map((m) => (
                      <li
                        key={m}
                        className="flex items-start gap-2.5 text-sm text-[#D0CAC4]"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#FF3B0A]" />
                        <span>{m}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-[#F4F0ED]/10 pt-5">
                  <div className="text-xs font-semibold tracking-widest text-[#9A948E] uppercase">
                    Commercial Outcome
                  </div>
                  <p className="mt-1.5 text-sm font-medium text-[#F4F0ED]">
                    {activeBlueprint.commercialFocus}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
