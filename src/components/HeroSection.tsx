import { useState, type MouseEvent } from 'react';
import { ASSETS, MARQUEE_ITEMS } from '../data/aisaData';
import { ResilientImage } from './ResilientImage';

export function HeroSection() {
  const [offset, setOffset] = useState({ nx: 0, ny: 0 });

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setOffset({ nx, ny });
  };

  const handleMouseLeave = () => {
    setOffset({ nx: 0, ny: 0 });
  };

  return (
    <section
      id="hero"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-screen pt-20 flex flex-col justify-between bg-surface dot-pattern overflow-hidden border-b border-outline"
    >
      <div className="max-w-7xl mx-auto px-6 w-full flex-1 flex flex-col justify-center py-8 md:py-12 relative">
        {/* Top Floating Tags */}
        <div className="flex flex-wrap items-center justify-between gap-gutter-sm mb-4 relative z-30">
          <div className="inline-flex items-center gap-gutter-sm px-3 py-1.5 bg-surface-container border border-outline">
            <ResilientImage
              src={ASSETS.logo}
              alt="AISA Crest"
              fallbackLabel="A"
              className="w-6 h-6 rounded-full object-contain bg-on-surface p-0.5"
            />
            <span className="font-label text-label-sm text-on-surface uppercase">
              MMIT, LOHEGAON // EST. 2022
            </span>
          </div>
          <div
            style={{
              transform: `translate3d(${offset.nx * 18}px, ${offset.ny * 18}px, 0) rotate(-2deg)`,
            }}
            className="px-3.5 py-1.5 bg-surface border border-tertiary text-tertiary font-label text-label-sm font-semibold transition-transform duration-150 ease-out"
          >
            CURIOSITY × INTELLIGENCE
          </div>
        </div>

        {/* Overlapping Giant Typography & Abstract 3D Sculpture */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center relative">
          {/* Left / Overlapping Giant AISA */}
          <div className="lg:col-span-7 relative z-20 flex flex-col gap-gutter-md lg:pr-4">
            <h1 className="font-display text-display-lg-mobile md:text-display-xl text-on-surface tracking-tighter leading-none md:scale-125 md:origin-left select-none">
              AISA<span className="text-primary">.</span>
            </h1>

            <div className="mt-2 md:mt-6 flex flex-col gap-gutter-sm max-w-md bg-surface/90 p-4 border-l-2 border-primary">
              <p className="font-display text-title-lg text-on-surface">
                Student AI playground at MMIT.
              </p>
              <p className="font-body text-body-sm text-on-surface-variant">
                We question, prototype, and push intelligence forward.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-gutter-md pt-2">
              <a
                href="#explore"
                className="group inline-flex items-center gap-gutter-sm px-6 py-4 bg-primary text-on-primary font-label text-label-lg font-semibold border-2 border-primary hover:bg-surface hover:text-primary transition-colors duration-state-change whitespace-nowrap"
              >
                <span>ENTER THE LAB</span>
                <span
                  className="material-symbols-outlined text-title-md transition-transform duration-state-change group-hover:translate-x-1"
                  aria-hidden="true"
                >
                  arrow_forward
                </span>
              </a>
              <a
                href="#team"
                className="inline-flex items-center gap-gutter-xs px-5 py-4 border border-outline bg-surface-container text-on-surface font-label text-label-md hover:border-secondary hover:text-secondary transition-colors duration-state-change whitespace-nowrap"
              >
                <span>MEET THE HUMANS</span>
              </a>
            </div>
          </div>

          {/* Right / Abstract 3D Sculpture Partially Overlapped by Typography on Desktop */}
          <div className="lg:col-span-6 lg:-ml-20 mt-8 lg:mt-0 relative z-10">
            <div
              style={{
                transform: `translate3d(${offset.nx * -14}px, ${offset.ny * -14}px, 0)`,
              }}
              className="relative aspect-square max-w-lg mx-auto border border-outline bg-surface-container overflow-hidden transition-transform duration-150 ease-out"
            >
              <ResilientImage
                src={ASSETS.heroSculpture}
                alt="Abstract 3D liquid-chrome and acid-lime sculpture"
                fallbackLabel="3D SCULPTURE"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-4 right-4 px-3 py-1.5 bg-surface/95 border border-outline font-label text-label-sm text-secondary">
                [ AI &amp; DS COLLECTIVE ]
              </div>
            </div>
            {/* Floating Decorative Crosshair */}
            <div
              style={{
                transform: `translate3d(${offset.nx * 24}px, ${offset.ny * 24}px, 0) rotate(6deg)`,
              }}
              className="hidden md:flex items-center justify-center w-14 h-14 bg-secondary text-on-secondary font-display text-headline-md absolute -bottom-5 -left-5 border border-surface transition-transform duration-150 ease-out select-none"
            >
              ✦
            </div>
          </div>
        </div>
      </div>

      {/* Kinetic Marquee */}
      <div className="border-t border-outline bg-primary text-on-primary py-3 overflow-hidden">
        <div className="animate-marquee font-display text-title-md uppercase tracking-wide whitespace-nowrap">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span key={`${item}-${idx}`} className="inline-flex items-center">
              <span className="mx-6">{item}</span>
              <span className="mx-2" aria-hidden="true">
                ✦
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
