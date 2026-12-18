import React from 'react';
import { ACHIEVEMENTS } from '../data/portfolioData';
import { AnimatedCounter } from './AnimatedCounter';
import { Reveal } from './Reveal';

export const ResultsSection: React.FC = () => {
  return (
    <section
      id="results"
      className="border-b border-[#F4F0ED]/10 bg-[#050505] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 border-b border-[#F4F0ED]/10 pb-10 lg:flex-row lg:items-end">
            <div>
              <p className="text-xs font-medium tracking-widest text-[#FF3B0A] uppercase">
                Results &amp; Achievements
              </p>
              <h2 className="mt-3 font-display text-4xl leading-[0.98] tracking-tight text-[#F4F0ED] sm:text-5xl lg:text-6xl text-balance">
                Measured Outcomes.{' '}
                <span className="font-editorial-italic font-normal text-[#FF3B0A]">
                  Verified Numbers.
                </span>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#9A948E]">
              Every campaign is built around commercial accountability—pairing
              audience reach with qualified leads, site traffic, and closed
              revenue.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-px bg-[#F4F0ED]/10 border border-[#F4F0ED]/10 md:grid-cols-2 lg:grid-cols-3">
          {ACHIEVEMENTS.map((stat, idx) => (
            <Reveal key={stat.id} delayMs={idx * 50} className="bg-[#050505]">
              <div className="flex h-full flex-col justify-between p-8 transition-colors duration-200 hover:bg-[#111111]">
                <div>
                  <div className="text-xs font-medium text-[#FF3B0A]">
                    {stat.brandContext}
                  </div>
                  <div className="mt-4 font-display text-6xl leading-none tracking-tight text-[#F4F0ED] sm:text-7xl">
                    <AnimatedCounter
                      target={stat.numericTarget}
                      prefix={stat.prefix}
                      suffix={stat.suffix}
                      decimals={stat.decimals}
                    />
                  </div>
                  <h3 className="mt-3 text-base font-semibold text-[#F4F0ED]">
                    {stat.label}
                  </h3>
                </div>

                <p className="mt-5 border-t border-[#F4F0ED]/10 pt-4 text-sm leading-relaxed text-[#9A948E]">
                  {stat.explanation}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
