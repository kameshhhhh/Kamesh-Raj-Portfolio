import React, { useState } from 'react';
import { ExternalLink, Laptop, Monitor, Smartphone } from 'lucide-react';
import { WEBSITE_SHOWCASE } from '../data/portfolioData';
import { Reveal } from './Reveal';
import { SafeImage } from './SafeImage';

const WEB_DISCIPLINES = [
  'Shopify',
  'WordPress',
  'Squarespace',
  'Wix',
  'E-commerce Websites',
  'Landing Pages',
  'Custom Website Design',
  'Website Optimisation',
];

export const WebDevelopmentSection: React.FC = () => {
  const [selectedId, setSelectedId] = useState(WEBSITE_SHOWCASE[0].id);
  const [viewportMode, setViewportMode] = useState<'laptop' | 'desktop' | 'mobile'>('laptop');

  const activeSite =
    WEBSITE_SHOWCASE.find((s) => s.id === selectedId) || WEBSITE_SHOWCASE[0];

  return (
    <section
      id="web-dev"
      className="border-b border-[#F4F0ED]/10 bg-[#050505] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 border-b border-[#F4F0ED]/10 pb-10 lg:flex-row lg:items-end">
            <div>
              <p className="text-xs font-medium tracking-widest text-[#FF3B0A] uppercase">
                Website Development
              </p>
              <h2 className="mt-3 font-display text-4xl leading-[0.98] tracking-tight text-[#F4F0ED] sm:text-5xl lg:text-6xl text-balance">
                E-commerce, WordPress &amp;{' '}
                <span className="font-editorial-italic font-normal text-[#FF3B0A]">
                  Custom Flagships.
                </span>
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#9A948E] lg:max-w-md lg:justify-end">
              {WEB_DISCIPLINES.map((item, idx) => (
                <React.Fragment key={item}>
                  <span className="text-[#D0CAC4]">{item}</span>
                  {idx < WEB_DISCIPLINES.length - 1 && (
                    <span className="text-[#FF3B0A]" aria-hidden="true">
                      ·
                    </span>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left selector list */}
          <div className="lg:col-span-4">
            <div className="max-h-[600px] overflow-y-auto divide-y divide-[#F4F0ED]/10 border-t border-b border-[#F4F0ED]/10 pr-1">
              {WEBSITE_SHOWCASE.map((site, idx) => {
                const active = site.id === activeSite.id;
                const num = (idx + 1).toString().padStart(2, '0');
                return (
                  <button
                    key={site.id}
                    type="button"
                    onClick={() => setSelectedId(site.id)}
                    className={`group flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition-colors ${
                      active ? 'bg-[#111111]' : 'hover:bg-[#111111]/50'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-baseline gap-2.5">
                        <span
                          className={`text-xs font-medium tabular-nums ${
                            active ? 'text-[#FF3B0A]' : 'text-[#736E69]'
                          }`}
                        >
                          {num}
                        </span>
                        <span
                          className={`font-display text-xl tracking-tight truncate ${
                            active
                              ? 'text-[#F4F0ED]'
                              : 'text-[#D0CAC4] group-hover:text-[#F4F0ED]'
                          }`}
                        >
                          {site.brand}
                        </span>
                      </div>
                      <div className="mt-0.5 pl-6 text-xs text-[#9A948E] truncate">
                        {site.platform} · {site.location}
                      </div>
                    </div>

                    <span
                      className={`h-2 w-2 shrink-0 transition-colors ${
                        active ? 'bg-[#FF3B0A]' : 'bg-transparent'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Interactive Device Mockup Stage */}
          <div className="lg:col-span-8">
            <Reveal delayMs={80}>
              <div className="border border-[#F4F0ED]/12 bg-[#111111] p-5 sm:p-8">
                {/* Stage Toolbar */}
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#F4F0ED]/10 pb-5">
                  <div>
                    <div className="text-xs text-[#FF3B0A] font-medium">
                      {activeSite.platform} · {activeSite.category}
                    </div>
                    <h3 className="mt-1 font-display text-3xl tracking-tight text-[#F4F0ED]">
                      {activeSite.brand}
                    </h3>
                  </div>

                  {/* Device Toggle */}
                  <div
                    role="group"
                    aria-label="Preview viewport frame"
                    className="flex items-center gap-1 bg-[#050505] p-1 border border-[#F4F0ED]/10"
                  >
                    <button
                      type="button"
                      onClick={() => setViewportMode('laptop')}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        viewportMode === 'laptop'
                          ? 'bg-[#FF3B0A] text-[#F4F0ED]'
                          : 'text-[#9A948E] hover:text-[#F4F0ED]'
                      }`}
                    >
                      <Laptop className="h-3.5 w-3.5" />
                      <span>Laptop</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewportMode('desktop')}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        viewportMode === 'desktop'
                          ? 'bg-[#FF3B0A] text-[#F4F0ED]'
                          : 'text-[#9A948E] hover:text-[#F4F0ED]'
                      }`}
                    >
                      <Monitor className="h-3.5 w-3.5" />
                      <span>Desktop</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewportMode('mobile')}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        viewportMode === 'mobile'
                          ? 'bg-[#FF3B0A] text-[#F4F0ED]'
                          : 'text-[#9A948E] hover:text-[#F4F0ED]'
                      }`}
                    >
                      <Smartphone className="h-3.5 w-3.5" />
                      <span>Mobile</span>
                    </button>
                  </div>
                </div>

                {/* Hardware Frame Display */}
                <div className="mt-7 flex justify-center">
                  {viewportMode === 'mobile' ? (
                    <div className="w-[270px] rounded-[28px] border-4 border-[#2A2A2A] bg-[#050505] p-2.5 shadow-2xl">
                      <div className="mx-auto mb-2 h-1.5 w-14 rounded-full bg-[#2A2A2A]" />
                      <div className="aspect-[9/16] overflow-hidden rounded-[18px] bg-[#050505]">
                        <SafeImage
                          src={activeSite.image}
                          alt={`${activeSite.brand} mobile preview`}
                          className="h-full w-full object-cover object-center"
                          fallbackTitle={activeSite.brand}
                        />
                      </div>
                    </div>
                  ) : viewportMode === 'desktop' ? (
                    <div className="w-full">
                      <div className="overflow-hidden border-2 border-[#2A2A2A] bg-[#050505]">
                        <div className="flex items-center justify-between border-b border-[#F4F0ED]/10 bg-[#0B0B0B] px-4 py-2">
                          <div className="flex items-center gap-1.5">
                            <span className="h-2 w-2 rounded-full bg-[#F4F0ED]/25" />
                            <span className="h-2 w-2 rounded-full bg-[#F4F0ED]/25" />
                            <span className="h-2 w-2 rounded-full bg-[#F4F0ED]/25" />
                          </div>
                          <span className="text-[11px] text-[#736E69]">
                            {activeSite.url || `${activeSite.brand.toLowerCase().replace(/\s+/g, '')}.com`}
                          </span>
                          <span className="text-[11px] text-[#736E69]">1440px</span>
                        </div>
                        <div className="aspect-[16/10] w-full overflow-hidden bg-[#050505]">
                          <SafeImage
                            src={activeSite.image}
                            alt={`${activeSite.brand} desktop preview`}
                            className="h-full w-full object-cover object-top"
                            fallbackTitle={activeSite.brand}
                          />
                        </div>
                      </div>
                      <div className="mx-auto h-5 w-24 bg-[#222222]" />
                      <div className="mx-auto h-1.5 w-44 bg-[#2E2E2E]" />
                    </div>
                  ) : (
                    /* Laptop frame */
                    <div className="w-full">
                      <div className="mx-auto max-w-[92%] rounded-t-xl border-[6px] border-[#262626] bg-[#050505]">
                        <div className="aspect-[16/10] w-full overflow-hidden">
                          <SafeImage
                            src={activeSite.image}
                            alt={`${activeSite.brand} laptop preview`}
                            className="h-full w-full object-cover object-top"
                            fallbackTitle={activeSite.brand}
                          />
                        </div>
                      </div>
                      <div className="mx-auto h-3 w-full rounded-b-lg bg-gradient-to-b from-[#333333] to-[#1D1D1D]">
                        <div className="mx-auto h-1 w-20 rounded-b bg-[#0E0E0E]" />
                      </div>
                    </div>
                  )}
                </div>

                {/* Concise Footer Info */}
                <div className="mt-7 flex flex-col justify-between gap-4 border-t border-[#F4F0ED]/10 pt-5 sm:flex-row sm:items-center">
                  <div>
                    <p className="text-sm text-[#D0CAC4]">{activeSite.summary}</p>
                    <p className="mt-1.5 text-xs text-[#9A948E]">
                      {activeSite.highlights.join(' · ')}
                    </p>
                  </div>

                  {activeSite.url && (
                    <a
                      href={activeSite.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-[#FF3B0A] px-4 py-2 text-xs font-semibold text-[#F4F0ED] transition-colors hover:bg-[#e23206] whitespace-nowrap shrink-0"
                    >
                      <span>Visit Site</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};
