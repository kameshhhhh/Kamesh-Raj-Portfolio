import React, { useState } from 'react';
import { ArrowUpRight, Layers, LineChart, Megaphone, MousePointerClick, Search, ShoppingBag, Sparkles, Globe } from 'lucide-react';
import { SERVICES } from '../data/portfolioData';
import { Reveal } from './Reveal';

const SERVICE_ICONS = [
  Layers,
  Sparkles,
  Megaphone,
  Globe,
  ShoppingBag,
  Search,
  LineChart,
  MousePointerClick,
];

export const ServicesSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeService = SERVICES[activeIndex];

  const scrollToWork = () => {
    const el = document.querySelector('#work');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="expertise"
      className="border-b border-[#F4F0ED]/10 bg-[#050505] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 pb-12 lg:flex-row lg:items-end">
            <div>
              <p className="text-xs font-medium tracking-widest text-[#FF3B0A] uppercase">
                What I Do
              </p>
              <h2 className="mt-3 font-display text-4xl leading-[0.98] tracking-tight text-[#F4F0ED] sm:text-5xl lg:text-6xl text-balance">
                Eight Disciplines.{' '}
                <span className="font-editorial-italic font-normal text-[#FF3B0A]">
                  One Cohesive Growth Engine.
                </span>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#9A948E]">
              From top-of-funnel creative direction to technical SEO, Shopify
              builds, and automated lead conversion—hover or select any capability
              to inspect its deliverables.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left: Interactive 01-08 Editorial List */}
          <div className="lg:col-span-7">
            <div className="divide-y divide-[#F4F0ED]/10 border-t border-b border-[#F4F0ED]/10">
              {SERVICES.map((service, idx) => {
                const isActive = idx === activeIndex;
                const Icon = SERVICE_ICONS[idx % SERVICE_ICONS.length];
                return (
                  <button
                    key={service.number}
                    type="button"
                    onMouseEnter={() => setActiveIndex(idx)}
                    onFocus={() => setActiveIndex(idx)}
                    onClick={() => setActiveIndex(idx)}
                    className={`group flex w-full flex-col gap-3 px-4 py-5 text-left transition-colors duration-150 sm:px-6 ${
                      isActive ? 'bg-[#111111]' : 'hover:bg-[#111111]/50'
                    }`}
                  >
                    <div className="flex w-full items-center justify-between gap-4">
                      <div className="flex items-baseline gap-4 sm:gap-6">
                        <span
                          className={`font-display text-xl tabular-nums transition-colors ${
                            isActive ? 'text-[#FF3B0A]' : 'text-[#736E69]'
                          }`}
                        >
                          {service.number}.
                        </span>
                        <span
                          className={`font-display text-2xl tracking-tight transition-colors sm:text-3xl ${
                            isActive
                              ? 'text-[#F4F0ED]'
                              : 'text-[#D0CAC4] group-hover:text-[#F4F0ED]'
                          }`}
                        >
                          {service.title}
                        </span>
                      </div>

                      <div className="flex items-center gap-3 shrink-0">
                        <Icon
                          className={`h-4 w-4 transition-colors ${
                            isActive ? 'text-[#FF3B0A]' : 'text-[#736E69]'
                          }`}
                        />
                        <ArrowUpRight
                          className={`h-4 w-4 transition-transform duration-200 ${
                            isActive
                              ? 'translate-x-0.5 -translate-y-0.5 text-[#FF3B0A]'
                              : 'text-[#736E69]'
                          }`}
                        />
                      </div>
                    </div>

                    <p className="pl-9 text-sm leading-relaxed text-[#9A948E] sm:pl-12">
                      {service.shortDesc}
                    </p>

                    {/* Mobile-only inline details when active */}
                    {isActive && (
                      <div className="mt-2 pl-9 sm:pl-12 lg:hidden">
                        <p className="text-xs font-medium text-[#FF3B0A]">
                          {service.featuredOutcome}
                        </p>
                        <ul className="mt-3 space-y-1.5">
                          {service.capabilities.map((cap) => (
                            <li
                              key={cap}
                              className="text-xs text-[#D0CAC4] flex items-center gap-2"
                            >
                              <span className="h-1 w-1 bg-[#FF3B0A]" />
                              <span>{cap}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Sticky Desktop Inspection Panel */}
          <div className="hidden lg:block lg:col-span-5">
            <div className="sticky top-24 border border-[#F4F0ED]/12 bg-[#111111] p-8">
              <div className="flex items-center justify-between border-b border-[#F4F0ED]/10 pb-5">
                <span className="font-display text-5xl text-[#FF3B0A] tabular-nums">
                  {activeService.number}
                </span>
                <span className="font-editorial-italic text-lg text-[#A8A29C]">
                  Capability Detail
                </span>
              </div>

              <h3 className="mt-6 font-display text-3xl tracking-tight text-[#F4F0ED]">
                {activeService.title}
              </h3>

              <p className="mt-4 text-sm leading-relaxed text-[#D0CAC4]">
                {activeService.detail}
              </p>

              <div className="mt-7 border-t border-[#F4F0ED]/10 pt-6">
                <h4 className="text-xs font-semibold tracking-widest text-[#9A948E] uppercase">
                  Core Deliverables
                </h4>
                <ul className="mt-4 space-y-2.5">
                  {activeService.capabilities.map((cap) => (
                    <li
                      key={cap}
                      className="flex items-start gap-3 text-sm text-[#F4F0ED]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#FF3B0A]"
                      />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 border-t border-[#F4F0ED]/10 pt-6">
                <h4 className="text-xs font-semibold tracking-widest text-[#9A948E] uppercase">
                  Verified Impact
                </h4>
                <p className="mt-2 text-sm font-medium text-[#FF3B0A]">
                  {activeService.featuredOutcome}
                </p>
              </div>

              <div className="mt-7 border-t border-[#F4F0ED]/10 pt-6 flex items-center justify-between gap-4">
                <div className="text-xs text-[#9A948E]">
                  {activeService.tools.join(' · ')}
                </div>
                <button
                  type="button"
                  onClick={scrollToWork}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F4F0ED] hover:text-[#FF3B0A] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>See Related Work</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
