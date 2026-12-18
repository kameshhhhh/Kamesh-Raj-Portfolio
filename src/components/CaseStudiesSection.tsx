import React, { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, ExternalLink, X } from 'lucide-react';
import {
  CASE_STUDIES,
  PROJECT_CATEGORIES,
  ProjectCaseStudy,
  ProjectCategory,
} from '../data/portfolioData';
import { Reveal } from './Reveal';
import { SafeImage } from './SafeImage';

export const CaseStudiesSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');
  const [activeCaseStudy, setActiveCaseStudy] = useState<ProjectCaseStudy | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveCaseStudy(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return CASE_STUDIES;
    return CASE_STUDIES.filter(
      (p) =>
        p.category === selectedCategory ||
        p.secondaryCategories?.includes(selectedCategory)
    );
  }, [selectedCategory]);

  const flagshipPof = filteredProjects.find((p) => p.id === 'pupil-of-fate');
  const cagauProject = filteredProjects.find((p) => p.id === 'cagau');
  const porscheProject = filteredProjects.find((p) => p.id === 'porsche-sri-lanka');

  const visualProjects = filteredProjects.filter(
    (p) =>
      p.id !== 'pupil-of-fate' &&
      p.id !== 'cagau' &&
      p.id !== 'porsche-sri-lanka' &&
      p.images.length > 0
  );

  const directoryProjects = filteredProjects.filter(
    (p) =>
      p.id !== 'pupil-of-fate' &&
      p.id !== 'cagau' &&
      p.id !== 'porsche-sri-lanka' &&
      p.images.length === 0
  );

  return (
    <section
      id="work"
      className="border-b border-[#F4F0ED]/10 bg-[#050505] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        {/* Header & Interactive Category Filter Bar */}
        <Reveal>
          <div className="flex flex-col justify-between gap-6 border-b border-[#F4F0ED]/10 pb-10 lg:flex-row lg:items-end">
            <div>
              <p className="text-xs font-medium tracking-widest text-[#FF3B0A] uppercase">
                Selected Work &amp; Case Studies
              </p>
              <h2 className="mt-3 font-display text-4xl leading-[0.98] tracking-tight text-[#F4F0ED] sm:text-5xl lg:text-6xl text-balance">
                Brands Scaled Across{' '}
                <span className="font-editorial-italic font-normal text-[#FF3B0A]">
                  Dubai, UK &amp; MENA.
                </span>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#9A948E]">
              Every engagement combines tailored visual storytelling with commercial
              mechanics—click any project below to inspect the full strategy and
              deliverables.
            </p>
          </div>

          {/* Functional Segmented Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="mt-8 flex flex-wrap items-center gap-2"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#FF3B0A] text-[#F4F0ED]'
                      : 'bg-[#111111] text-[#A8A29C] hover:text-[#F4F0ED] border border-[#F4F0ED]/10'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* 1. FLAGSHIP FULL-WIDTH CASE STUDY — PUPIL OF FATE MOTORS */}
        {flagshipPof && (
          <Reveal delayMs={60}>
            <article
              data-cursor="view"
              onClick={() => setActiveCaseStudy(flagshipPof)}
              className="group mt-12 cursor-pointer border border-[#F4F0ED]/12 bg-[#111111] p-6 transition-colors duration-200 hover:border-[#FF3B0A]/60 sm:p-8 lg:p-10"
            >
              <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
                <div className="lg:col-span-6">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#9A948E]">
                    <span className="text-[#FF3B0A] font-medium">
                      Flagship Case Study
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{flagshipPof.location}</span>
                    <span aria-hidden="true">·</span>
                    <span>{flagshipPof.yearOrRole}</span>
                  </div>

                  <h3 className="mt-4 font-display text-4xl tracking-tight text-[#F4F0ED] sm:text-5xl">
                    {flagshipPof.name}
                  </h3>

                  <p className="mt-4 text-base leading-relaxed text-[#D0CAC4]">
                    {flagshipPof.headline}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-[#9A948E]">
                    {flagshipPof.summary}
                  </p>

                  {/* 4 Key Metrics */}
                  <div className="mt-7 grid grid-cols-2 gap-4 border-t border-b border-[#F4F0ED]/10 py-5 sm:grid-cols-4">
                    {flagshipPof.metrics.map((m) => (
                      <div key={m.label}>
                        <div className="font-display text-2xl text-[#F4F0ED] tabular-nums sm:text-3xl">
                          {m.value}
                        </div>
                        <div className="mt-0.5 text-[11px] text-[#9A948E]">
                          {m.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 flex items-center justify-between gap-4">
                    <span className="text-xs text-[#A8A29C]">
                      {flagshipPof.platforms.join(' · ')}
                    </span>
                    <div className="flex items-center gap-4 shrink-0">
                      {flagshipPof.externalUrl && (
                        <a
                          href={flagshipPof.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1 text-xs font-medium text-[#F4F0ED] hover:text-[#FF3B0A] transition-colors whitespace-nowrap"
                        >
                          <span>Visit Website</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FF3B0A] group-hover:translate-x-0.5 transition-transform whitespace-nowrap">
                        <span>Inspect Case Study</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                </div>

                {/* Live Website + Dual Mobile Showcase Frames */}
                <div className="lg:col-span-6">
                  <div className="space-y-4">
                    <div className="overflow-hidden border border-[#F4F0ED]/12 bg-[#050505]">
                      <div className="flex items-center justify-between border-b border-[#F4F0ED]/10 bg-[#090909] px-3 py-1.5 text-[10px] text-[#9A948E]">
                        <span>trading.pupiloffate.ae</span>
                        <span className="text-[#FF3B0A]">Live Website</span>
                      </div>
                      <SafeImage
                        src={flagshipPof.images[0]}
                        alt="Pupil of Fate Motors live trading website"
                        className="aspect-[16/9] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                        fallbackTitle="Pupil of Fate Website"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="overflow-hidden border border-[#F4F0ED]/12 bg-[#050505] p-1.5">
                        <SafeImage
                          src={flagshipPof.images[1]}
                          alt="Pupil of Fate Motors verified Instagram profile showing 113K followers"
                          className="aspect-[9/14] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                          fallbackTitle="POF Motors"
                          fallbackSubtitle="113K+ Verified IG"
                        />
                      </div>
                      <div className="overflow-hidden border border-[#F4F0ED]/12 bg-[#050505] p-1.5">
                        <SafeImage
                          src={flagshipPof.images[2]}
                          alt="Pupil of Fate Motors Reels grid showing 2.5M views on top post"
                          className="aspect-[9/14] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                          fallbackTitle="2.5M Reel Views"
                          fallbackSubtitle="Showroom Reels Grid"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          </Reveal>
        )}

        {/* 2. TWO-COLUMN EDITORIAL SHOWCASE — CAGAU & PORSCHE SRI LANKA */}
        {(cagauProject || porscheProject) && (
          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {cagauProject && (
              <Reveal delayMs={80} className={porscheProject ? 'lg:col-span-7' : 'lg:col-span-12'}>
                <article
                  data-cursor="view"
                  onClick={() => setActiveCaseStudy(cagauProject)}
                  className="group flex h-full cursor-pointer flex-col justify-between border border-[#F4F0ED]/12 bg-[#111111] p-6 transition-colors duration-200 hover:border-[#FF3B0A]/60 sm:p-8"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#9A948E]">
                      <span>
                        {cagauProject.category} · {cagauProject.location}
                      </span>
                      <span className="font-editorial-italic text-base text-[#FF3B0A]">
                        280K+ Followers
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-3xl tracking-tight text-[#F4F0ED] sm:text-4xl">
                      {cagauProject.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#D0CAC4]">
                      {cagauProject.headline}
                    </p>

                    {/* Composite Live Website + IG Gallery */}
                    <div className="mt-6 space-y-3">
                      <div className="overflow-hidden border border-[#F4F0ED]/10 bg-[#050505]">
                        <SafeImage
                          src={cagauProject.images[0]}
                          alt="Cagau live Shopify website"
                          className="aspect-[16/9] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                          fallbackTitle="Cagau Website"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div className="overflow-hidden border border-[#F4F0ED]/10 bg-[#050505]">
                          <SafeImage
                            src={cagauProject.images[1]}
                            alt="Cagau Instagram profile showing 280K followers"
                            className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                            fallbackTitle="Cagau IG"
                          />
                        </div>
                        <div className="overflow-hidden border border-[#F4F0ED]/10 bg-[#050505]">
                          <SafeImage
                            src={cagauProject.images[2]}
                            alt="Cagau luxury watch Reels reaching 112K+ views"
                            className="aspect-[16/10] w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                            fallbackTitle="Watch Reels"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#F4F0ED]/10 pt-4 text-xs">
                    <span className="text-[#9A948E]">
                      {cagauProject.platforms.join(' · ')}
                    </span>
                    <div className="flex items-center gap-4">
                      {cagauProject.externalUrl && (
                        <a
                          href={cagauProject.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1 font-medium text-[#F4F0ED] hover:text-[#FF3B0A]"
                        >
                          <span>cagau.com</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                      <span className="inline-flex items-center gap-1 font-semibold text-[#FF3B0A]">
                        <span>Case Study</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </div>
                </article>
              </Reveal>
            )}

            {porscheProject && (
              <Reveal delayMs={120} className={cagauProject ? 'lg:col-span-5' : 'lg:col-span-12'}>
                <article
                  data-cursor="view"
                  onClick={() => setActiveCaseStudy(porscheProject)}
                  className="group flex h-full cursor-pointer flex-col justify-between border border-[#F4F0ED]/12 bg-[#0b0b0b] p-6 transition-colors duration-200 hover:border-[#FF3B0A]/60 sm:p-8"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs text-[#9A948E]">
                      <span>
                        {porscheProject.category} · {porscheProject.location}
                      </span>
                      <span className="tabular-nums text-[#F4F0ED]">
                        {porscheProject.yearOrRole}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-3xl tracking-tight text-[#F4F0ED] sm:text-4xl">
                      {porscheProject.name}
                    </h3>

                    <p className="mt-3 font-editorial-italic text-xl leading-snug text-[#FF3B0A]">
                      Social Media Marketing Manager
                    </p>

                    {porscheProject.images[0] && (
                      <div className="mt-5 overflow-hidden border border-[#F4F0ED]/10 bg-[#050505]">
                        <SafeImage
                          src={porscheProject.images[0]}
                          alt="Porsche Sri Lanka official portal"
                          className="aspect-[16/10] w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                          fallbackTitle="Porsche Sri Lanka"
                        />
                      </div>
                    )}

                    <p className="mt-4 text-sm leading-relaxed text-[#D0CAC4]">
                      {porscheProject.summary}
                    </p>

                    <ul className="mt-5 space-y-2 border-t border-[#F4F0ED]/10 pt-4">
                      {porscheProject.strategy.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-xs leading-relaxed text-[#A8A29C]"
                        >
                          <span className="mt-1.5 h-1 w-1 shrink-0 bg-[#FF3B0A]" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#F4F0ED]/10 pt-4 text-xs">
                    <span className="text-[#9A948E]">
                      {porscheProject.platforms.join(' · ')}
                    </span>
                    <div className="flex items-center gap-3">
                      {porscheProject.externalUrl && (
                        <a
                          href={porscheProject.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1 font-medium text-[#F4F0ED] hover:text-[#FF3B0A]"
                        >
                          <span>Website</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                      <span className="inline-flex items-center gap-1 font-semibold text-[#FF3B0A]">
                        <span>Details</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </div>
                </article>
              </Reveal>
            )}
          </div>
        )}

        {/* 3. BROWSER-MOCKUP VISUAL SHOWCASE GRID FOR ALL REMAINING BRAND WEBSITES */}
        {visualProjects.length > 0 && (
          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {visualProjects.map((project, idx) => {
              const displayUrl = project.externalUrl
                ? project.externalUrl.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')
                : `${project.name.toLowerCase().replace(/\s+/g, '')}.com`;
              return (
                <Reveal key={project.id} delayMs={idx * 40}>
                  <article
                    data-cursor="view"
                    onClick={() => setActiveCaseStudy(project)}
                    className="group flex h-full cursor-pointer flex-col justify-between border border-[#F4F0ED]/12 bg-[#111111] transition-colors duration-200 hover:border-[#FF3B0A]/60"
                  >
                    <div>
                      {/* Minimal Browser Mockup Chrome */}
                      <div className="flex items-center justify-between border-b border-[#F4F0ED]/10 bg-[#090909] px-4 py-2.5">
                        <div className="flex items-center gap-1.5">
                          <span className="h-2 w-2 rounded-full bg-[#F4F0ED]/20" />
                          <span className="h-2 w-2 rounded-full bg-[#F4F0ED]/20" />
                          <span className="h-2 w-2 rounded-full bg-[#F4F0ED]/20" />
                        </div>
                        <span className="text-[11px] text-[#9A948E] truncate max-w-[180px]">
                          {displayUrl}
                        </span>
                        <span className="text-[11px] text-[#FF3B0A] font-medium">
                          {project.location}
                        </span>
                      </div>

                      {/* Live Website Preview Image */}
                      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#050505]">
                        <SafeImage
                          src={project.images[0]}
                          alt={`${project.name} live website preview`}
                          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                          fallbackTitle={project.name}
                          fallbackSubtitle={project.scope}
                        />
                      </div>

                      <div className="p-6">
                        <div className="flex items-center justify-between gap-4 text-xs text-[#9A948E]">
                          <span>{project.category}</span>
                          <span>{project.yearOrRole}</span>
                        </div>
                        <h3 className="mt-2 font-display text-3xl tracking-tight text-[#F4F0ED]">
                          {project.name}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#A8A29C]">
                          {project.headline}
                        </p>
                      </div>
                    </div>

                    <div className="mx-6 mb-6 flex items-center justify-between border-t border-[#F4F0ED]/10 pt-4 text-xs">
                      {project.externalUrl ? (
                        <a
                          href={project.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1.5 font-medium text-[#F4F0ED] hover:text-[#FF3B0A] transition-colors"
                        >
                          <span>Visit Live Site</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      ) : (
                        <span className="text-[#9A948E]">
                          {project.platforms.join(' · ')}
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1 font-semibold text-[#FF3B0A]">
                        <span>Case Study</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        )}

        {/* 4. EDITORIAL BRAND INDEX — REMAINING CLIENT ENGAGEMENTS */}
        {directoryProjects.length > 0 && (
          <Reveal delayMs={100}>
            <div className="mt-14 border-t border-[#F4F0ED]/10 pt-10">
              <div className="flex flex-wrap items-baseline justify-between gap-4 pb-6">
                <h3 className="font-display text-2xl tracking-tight text-[#F4F0ED] sm:text-3xl">
                  Additional Brand Engagements
                </h3>
                <span className="text-xs text-[#9A948E]">
                  Click any engagement to inspect deliverables &amp; approach
                </span>
              </div>

              <div className="divide-y divide-[#F4F0ED]/10 border-t border-b border-[#F4F0ED]/10">
                {directoryProjects.map((project) => (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => setActiveCaseStudy(project)}
                    className="group grid w-full grid-cols-1 items-center gap-3 py-5 text-left transition-colors hover:bg-[#111111] sm:px-4 md:grid-cols-12"
                  >
                    <div className="md:col-span-4">
                      <span className="font-display text-2xl tracking-tight text-[#F4F0ED] group-hover:text-[#FF3B0A] transition-colors">
                        {project.name}
                      </span>
                    </div>
                    <div className="text-xs text-[#9A948E] md:col-span-3">
                      <span>{project.category}</span>
                      <span className="mx-2" aria-hidden="true">
                        ·
                      </span>
                      <span>{project.location}</span>
                    </div>
                    <div className="text-sm text-[#D0CAC4] md:col-span-4">
                      {project.scope}
                    </div>
                    <div className="flex justify-start md:col-span-1 md:justify-end">
                      <ArrowUpRight className="h-4 w-4 text-[#736E69] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FF3B0A]" />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </Reveal>
        )}
      </div>

      {/* Interactive Case Study Modal / Lightbox */}
      {activeCaseStudy && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-modal-title"
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#050505]/90 p-4 backdrop-blur-md sm:p-6"
          onClick={() => setActiveCaseStudy(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto border border-[#F4F0ED]/15 bg-[#111111] p-6 sm:p-10"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveCaseStudy(null)}
              aria-label="Close case study"
              className="absolute top-5 right-5 flex h-10 w-10 items-center justify-center border border-[#F4F0ED]/15 bg-[#050505] text-[#F4F0ED] transition-colors hover:border-[#FF3B0A] hover:text-[#FF3B0A]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex flex-wrap items-center gap-2 text-xs text-[#9A948E]">
              <span className="text-[#FF3B0A] font-medium">
                {activeCaseStudy.category}
              </span>
              <span aria-hidden="true">·</span>
              <span>{activeCaseStudy.location}</span>
              <span aria-hidden="true">·</span>
              <span>{activeCaseStudy.yearOrRole}</span>
            </div>

            <h3
              id="case-study-modal-title"
              className="mt-3 pr-12 font-display text-4xl tracking-tight text-[#F4F0ED] sm:text-5xl"
            >
              {activeCaseStudy.name}
            </h3>

            <p className="mt-2 text-sm font-medium text-[#D0CAC4]">
              {activeCaseStudy.scope}
            </p>

            <p className="mt-5 text-base leading-relaxed text-[#F4F0ED]/90">
              {activeCaseStudy.headline}
            </p>

            <p className="mt-3 text-sm leading-relaxed text-[#A8A29C]">
              {activeCaseStudy.summary}
            </p>

            {/* Metrics */}
            <div className="mt-7 grid grid-cols-2 gap-4 border-t border-b border-[#F4F0ED]/10 py-5 sm:grid-cols-4">
              {activeCaseStudy.metrics.map((metric) => (
                <div key={metric.label}>
                  <div className="font-display text-2xl text-[#FF3B0A] tabular-nums sm:text-3xl">
                    {metric.value}
                  </div>
                  <div className="mt-0.5 text-xs text-[#9A948E]">
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Strategy Breakdown */}
            <div className="mt-7">
              <h4 className="text-xs font-semibold tracking-widest text-[#9A948E] uppercase">
                Execution &amp; Key Contributions
              </h4>
              <ul className="mt-3 space-y-2.5">
                {activeCaseStudy.strategy.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm leading-relaxed text-[#D0CAC4]"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#FF3B0A]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Images Gallery if present */}
            {activeCaseStudy.images.length > 0 && (
              <div
                className={`mt-8 grid gap-4 ${
                  activeCaseStudy.images.length === 1
                    ? 'grid-cols-1'
                    : 'grid-cols-1 sm:grid-cols-2'
                }`}
              >
                {activeCaseStudy.images.map((img, i) => (
                  <div
                    key={img}
                    className={`overflow-hidden border border-[#F4F0ED]/10 bg-[#050505] ${
                      activeCaseStudy.images.length === 3 && i === 0
                        ? 'sm:col-span-2'
                        : ''
                    }`}
                  >
                    <SafeImage
                      src={img}
                      alt={`${activeCaseStudy.name} asset ${i + 1}`}
                      className="w-full object-contain max-h-[420px]"
                      fallbackTitle={activeCaseStudy.name}
                    />
                  </div>
                ))}
              </div>
            )}

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#F4F0ED]/10 pt-5">
              <div className="text-xs text-[#9A948E]">
                Platforms: {activeCaseStudy.platforms.join(' · ')}
              </div>

              {activeCaseStudy.externalUrl ? (
                <a
                  href={activeCaseStudy.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#FF3B0A] px-5 py-2.5 text-xs font-semibold text-[#F4F0ED] transition-colors hover:bg-[#e23206]"
                >
                  <span>Visit Live Website</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setActiveCaseStudy(null);
                    document
                      .querySelector('#contact')
                      ?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-2 bg-[#FF3B0A] px-5 py-2.5 text-xs font-semibold text-[#F4F0ED] transition-colors hover:bg-[#e23206]"
                >
                  <span>Discuss a Similar Project</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
