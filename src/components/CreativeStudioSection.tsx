import React, { useEffect, useState } from 'react';
import { Expand, ExternalLink, Film, Play, X } from 'lucide-react';
import {
  MANAGED_REELS_ACCOUNTS,
  ManagedReelsAccount,
  ReelVideoItem,
  STUDIO_GALLERY,
  StudioMediaItem,
} from '../data/portfolioData';
import { Reveal } from './Reveal';
import { SafeImage } from './SafeImage';

const STUDIO_DISCIPLINES = [
  'All Studio Work',
  'Reels & Short-Form Video',
  'Photography & Art Direction',
  'Graphic Design & Ad Creatives',
  'Brand Content',
] as const;

const STUDIO_TOOLS = [
  'CapCut Video Editing',
  'Adobe Photoshop',
  'Adobe Illustrator',
  'Canva',
  'Animaker Animation',
];

export const CreativeStudioSection: React.FC = () => {
  const [selectedAccountId, setSelectedAccountId] = useState<string>(
    MANAGED_REELS_ACCOUNTS[0].id
  );
  const [activeReelModal, setActiveReelModal] = useState<{
    account: ManagedReelsAccount;
    reel: ReelVideoItem;
  } | null>(null);

  const [filter, setFilter] = useState<(typeof STUDIO_DISCIPLINES)[number]>('All Studio Work');
  const [lightboxItem, setLightboxItem] = useState<StudioMediaItem | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxItem(null);
        setActiveReelModal(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const activeAccount =
    MANAGED_REELS_ACCOUNTS.find((a) => a.id === selectedAccountId) ||
    MANAGED_REELS_ACCOUNTS[0];

  const visibleItems =
    filter === 'All Studio Work'
      ? STUDIO_GALLERY
      : STUDIO_GALLERY.filter((item) => item.discipline === filter);

  return (
    <section
      id="studio"
      className="border-b border-[#F4F0ED]/10 bg-[#050505] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 border-b border-[#F4F0ED]/10 pb-10 lg:flex-row lg:items-end">
            <div>
              <p className="text-xs font-medium tracking-widest text-[#FF3B0A] uppercase">
                Creative Production &amp; Reels
              </p>
              <h2 className="mt-3 font-display text-4xl leading-[0.98] tracking-tight text-[#F4F0ED] sm:text-5xl lg:text-6xl text-balance">
                Photography, Reels &amp;{' '}
                <span className="font-editorial-italic font-normal text-[#FF3B0A]">
                  Visual Direction.
                </span>
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#9A948E] lg:max-w-md lg:justify-end">
              {STUDIO_TOOLS.map((tool, idx) => (
                <React.Fragment key={tool}>
                  <span className="text-[#D0CAC4]">{tool}</span>
                  {idx < STUDIO_TOOLS.length - 1 && (
                    <span className="text-[#FF3B0A]" aria-hidden="true">
                      ·
                    </span>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        </Reveal>

        {/* MANAGED SOCIAL ACCOUNTS & SELF-PRODUCED REELS SHOWCASE */}
        <Reveal delayMs={60}>
          <div className="mt-12 border border-[#F4F0ED]/12 bg-[#111111] p-6 sm:p-8 lg:p-10">
            <div className="flex flex-col justify-between gap-6 border-b border-[#F4F0ED]/10 pb-6 lg:flex-row lg:items-end">
              <div>
                <div className="flex items-center gap-2 text-xs font-medium text-[#FF3B0A]">
                  <Film className="h-3.5 w-3.5" />
                  <span>Managed Instagram Accounts · Shot &amp; Edited In-House</span>
                </div>
                <h3 className="mt-2 font-display text-3xl tracking-tight text-[#F4F0ED] sm:text-4xl">
                  Reels Produced &amp; Edited by Kamesh Raj
                </h3>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#A8A29C]">
                  Accounts personally managed end-to-end—covering concept, filming,
                  CapCut/editorial cutting, pacing, and organic Reels distribution.
                </p>
              </div>

              {/* Account Selector Tabs */}
              <div
                role="tablist"
                aria-label="Select managed Instagram Reels account"
                className="flex flex-wrap items-center gap-2"
              >
                {MANAGED_REELS_ACCOUNTS.map((acc) => {
                  const active = acc.id === activeAccount.id;
                  return (
                    <button
                      key={acc.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedAccountId(acc.id)}
                      className={`px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-[#FF3B0A] text-[#F4F0ED]'
                          : 'bg-[#050505] text-[#A8A29C] border border-[#F4F0ED]/10 hover:text-[#F4F0ED]'
                      }`}
                    >
                      {acc.handle}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Selected Account Layout */}
            <div className="mt-8 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
              {/* Left Account Brief & Direct Profile Link */}
              <div className="lg:col-span-4">
                <div className="text-xs font-medium text-[#FF3B0A]">
                  {activeAccount.sector} · {activeAccount.location}
                </div>
                <h4 className="mt-2 font-display text-3xl tracking-tight text-[#F4F0ED]">
                  {activeAccount.brandName}
                </h4>
                <p className="mt-1 font-editorial-italic text-lg text-[#D0CAC4]">
                  {activeAccount.roleSummary}
                </p>

                <ul className="mt-5 space-y-2.5 border-t border-[#F4F0ED]/10 pt-5">
                  {activeAccount.highlights.map((hl) => (
                    <li
                      key={hl}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#D0CAC4]"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#FF3B0A]" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#F4F0ED]/10 pt-5">
                  <a
                    href={activeAccount.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#FF3B0A] px-5 py-2.5 text-xs font-semibold text-[#F4F0ED] transition-colors hover:bg-[#e23206] whitespace-nowrap"
                  >
                    <span>Open {activeAccount.handle} on Instagram</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={activeAccount.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 border border-[#F4F0ED]/20 px-4 py-2.5 text-xs font-medium text-[#D0CAC4] transition-colors hover:border-[#F4F0ED] hover:text-[#F4F0ED] whitespace-nowrap"
                  >
                    <span>Website</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>

              {/* Right Reels / Video Showcase Grid */}
              <div className="lg:col-span-8">
                <div
                  className={`grid gap-4 ${
                    activeAccount.reels.length === 3
                      ? 'grid-cols-1 sm:grid-cols-3'
                      : 'grid-cols-1 sm:grid-cols-2'
                  }`}
                >
                  {activeAccount.reels.map((reel) => {
                    const isPlayable = Boolean(reel.videoSrc || reel.youtubeId);
                    const shouldAutoplayCard =
                      Boolean(reel.videoSrc) && reel.previewMode !== 'poster';
                    return (
                      <div
                        key={reel.id}
                        className="group relative flex flex-col overflow-hidden border border-[#F4F0ED]/12 bg-[#050505]"
                      >
                        {shouldAutoplayCard ? (
                          <div className="relative aspect-[9/14] w-full overflow-hidden bg-[#050505]">
                            <video
                              src={reel.videoSrc}
                              poster={reel.poster}
                              autoPlay
                              loop
                              muted
                              playsInline
                              className="h-full w-full object-cover"
                            />
                            <button
                              type="button"
                              onClick={() =>
                                setActiveReelModal({ account: activeAccount, reel })
                              }
                              aria-label={`Play ${reel.title} in fullscreen`}
                              className="absolute inset-0 flex flex-col items-center justify-end bg-gradient-to-t from-[#050505]/90 via-transparent to-transparent p-4 text-left transition-opacity"
                            >
                              <span className="mb-auto mt-auto flex h-11 w-11 items-center justify-center rounded-full border border-[#F4F0ED]/40 bg-[#050505]/70 text-[#F4F0ED] transition-transform group-hover:scale-110 group-hover:border-[#FF3B0A] group-hover:bg-[#FF3B0A]">
                                <Play className="h-4 w-4 fill-current" />
                              </span>
                            </button>
                          </div>
                        ) : isPlayable ? (
                          <button
                            type="button"
                            onClick={() =>
                              setActiveReelModal({ account: activeAccount, reel })
                            }
                            aria-label={`Play ${reel.title}`}
                            className="relative aspect-[9/14] w-full overflow-hidden bg-[#050505] text-left"
                          >
                            <SafeImage
                              src={reel.poster}
                              alt={reel.title}
                              className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                              fallbackTitle={reel.title}
                            />
                            <div
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505]/85 via-[#050505]/10 to-transparent"
                            />
                            <span className="absolute inset-0 flex items-center justify-center">
                              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#F4F0ED]/40 bg-[#050505]/75 text-[#F4F0ED] transition-transform group-hover:scale-110 group-hover:border-[#FF3B0A] group-hover:bg-[#FF3B0A]">
                                <Play className="h-4 w-4 fill-current" />
                              </span>
                            </span>
                          </button>
                        ) : (
                          <a
                            href={activeAccount.instagramUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Watch ${reel.title} on ${activeAccount.handle} Instagram`}
                            className="relative block aspect-[9/14] w-full overflow-hidden bg-[#050505] text-left"
                          >
                            <SafeImage
                              src={reel.poster}
                              alt={reel.title}
                              className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                              fallbackTitle={reel.title}
                            />
                            <div
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505]/90 via-[#050505]/15 to-transparent"
                            />
                            <span className="absolute inset-0 flex items-center justify-center">
                              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#F4F0ED]/40 bg-[#050505]/70 text-[#F4F0ED] transition-transform group-hover:scale-110 group-hover:border-[#FF3B0A] group-hover:bg-[#FF3B0A]">
                                <Play className="h-4 w-4 fill-current" />
                              </span>
                            </span>
                          </a>
                        )}

                        <div className="border-t border-[#F4F0ED]/10 bg-[#0B0B0B] p-4">
                          <div className="flex items-center justify-between gap-2 text-[11px] text-[#FF3B0A]">
                            <span>{activeAccount.handle}</span>
                            {reel.viewsLabel && (
                              <span className="text-[#9A948E]">{reel.viewsLabel}</span>
                            )}
                          </div>
                          <h5 className="mt-1 font-display text-xl tracking-tight text-[#F4F0ED]">
                            {reel.title}
                          </h5>
                          <p className="mt-0.5 text-xs text-[#9A948E]">
                            {reel.subtitle}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Filter controls for Full Creative Studio Archive */}
        <Reveal delayMs={80}>
          <div className="mt-14 flex flex-wrap items-center justify-between gap-4">
            <h3 className="font-display text-2xl tracking-tight text-[#F4F0ED] sm:text-3xl">
              Creative Studio Visual Archive
            </h3>
            <div
              role="tablist"
              aria-label="Filter creative production gallery"
              className="flex flex-wrap items-center gap-2"
            >
              {STUDIO_DISCIPLINES.map((disc) => {
                const active = filter === disc;
                return (
                  <button
                    key={disc}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(disc)}
                    className={`px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#FF3B0A] text-[#F4F0ED]'
                        : 'bg-[#111111] text-[#A8A29C] border border-[#F4F0ED]/10 hover:text-[#F4F0ED]'
                    }`}
                  >
                    {disc}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Asymmetric Creative Studio Gallery */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-12">
          {visibleItems.map((item, idx) => {
            const isWide = item.aspect === 'landscape';
            const colSpan = isWide ? 'md:col-span-6' : 'md:col-span-3';
            return (
              <Reveal key={item.id} delayMs={idx * 45} className={colSpan}>
                <button
                  type="button"
                  data-cursor="view"
                  onClick={() => setLightboxItem(item)}
                  className="group relative flex h-full w-full flex-col overflow-hidden border border-[#F4F0ED]/12 bg-[#111111] text-left transition-colors hover:border-[#FF3B0A]/60"
                >
                  <div
                    className={`relative w-full overflow-hidden bg-[#050505] ${
                      isWide ? 'aspect-[16/10]' : 'aspect-[9/14]'
                    }`}
                  >
                    <SafeImage
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                      fallbackTitle={item.title}
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505]/90 via-transparent to-transparent"
                    />
                    <span className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center border border-[#F4F0ED]/20 bg-[#050505]/80 text-[#F4F0ED] opacity-0 transition-opacity group-hover:opacity-100">
                      <Expand className="h-3.5 w-3.5" />
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <div className="text-[11px] font-medium text-[#FF3B0A]">
                        {item.brand} · {item.discipline}
                      </div>
                      <h3 className="mt-1.5 font-display text-2xl tracking-tight text-[#F4F0ED]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-[#9A948E]">
                        {item.caption}
                      </p>
                    </div>
                    <div className="mt-4 border-t border-[#F4F0ED]/10 pt-3 text-[11px] text-[#A8A29C]">
                      {item.tools.join(' · ')}
                    </div>
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Playable Video Reel Modal */}
      {activeReelModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="reel-player-title"
          className="fixed inset-0 z-[90] flex items-center justify-center bg-[#050505]/94 p-4 backdrop-blur-md sm:p-8"
          onClick={() => setActiveReelModal(null)}
        >
          <div
            className="relative w-full max-w-xl border border-[#F4F0ED]/15 bg-[#111111] p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveReelModal(null)}
              aria-label="Close reel video player"
              className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center border border-[#F4F0ED]/15 bg-[#050505] text-[#F4F0ED] hover:border-[#FF3B0A] hover:text-[#FF3B0A]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="text-xs font-medium text-[#FF3B0A]">
              {activeReelModal.account.handle} · {activeReelModal.account.brandName}
            </div>
            <h3
              id="reel-player-title"
              className="mt-1 pr-12 font-display text-3xl tracking-tight text-[#F4F0ED]"
            >
              {activeReelModal.reel.title}
            </h3>
            <p className="mt-1 text-xs text-[#9A948E]">
              {activeReelModal.reel.subtitle}
            </p>

            <div className="mt-5 flex justify-center bg-[#050505] border border-[#F4F0ED]/10 overflow-hidden">
              {activeReelModal.reel.videoSrc ? (
                <video
                  src={activeReelModal.reel.videoSrc}
                  poster={activeReelModal.reel.poster}
                  controls
                  autoPlay
                  playsInline
                  className="max-h-[65vh] w-full object-contain"
                />
              ) : activeReelModal.reel.youtubeId ? (
                <iframe
                  title={activeReelModal.reel.title}
                  src={`https://www.youtube.com/embed/${activeReelModal.reel.youtubeId}?autoplay=1&rel=0`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="aspect-[9/16] h-[62vh] max-h-[540px] w-auto border-0"
                />
              ) : null}
            </div>

            <div className="mt-5 flex items-center justify-between gap-4">
              <span className="text-xs text-[#9A948E]">
                {activeReelModal.account.roleSummary}
              </span>
              <a
                href={activeReelModal.account.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 bg-[#FF3B0A] px-4 py-2 text-xs font-semibold text-[#F4F0ED] hover:bg-[#e23206] whitespace-nowrap"
              >
                <span>Open Instagram</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Fullscreen Media Lightbox */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="studio-lightbox-title"
          className="fixed inset-0 z-[85] flex items-center justify-center bg-[#050505]/94 p-4 backdrop-blur-md sm:p-8"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto border border-[#F4F0ED]/15 bg-[#111111] p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              aria-label="Close studio lightbox"
              className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center border border-[#F4F0ED]/15 bg-[#050505] text-[#F4F0ED] hover:border-[#FF3B0A] hover:text-[#FF3B0A]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="text-xs font-medium text-[#FF3B0A]">
              {lightboxItem.brand} · {lightboxItem.format}
            </div>
            <h3
              id="studio-lightbox-title"
              className="mt-2 pr-12 font-display text-3xl tracking-tight text-[#F4F0ED] sm:text-4xl"
            >
              {lightboxItem.title}
            </h3>

            <div className="mt-6 overflow-hidden border border-[#F4F0ED]/10 bg-[#050505]">
              <SafeImage
                src={lightboxItem.image}
                alt={lightboxItem.title}
                className="mx-auto max-h-[540px] w-auto object-contain"
                fallbackTitle={lightboxItem.title}
              />
            </div>

            <div className="mt-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <p className="max-w-2xl text-sm leading-relaxed text-[#D0CAC4]">
                {lightboxItem.caption}
              </p>
              <span className="text-xs text-[#9A948E] shrink-0">
                {lightboxItem.tools.join(' · ')}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
