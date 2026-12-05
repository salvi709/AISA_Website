import { useState } from 'react';
import { ASSETS, LAB_FACTS } from '../data/aisaData';
import { ResilientImage } from './ResilientImage';

export function CuriosityLabSection() {
  const [labIdx, setLabIdx] = useState(0);
  const [pulseCount, setPulseCount] = useState(0);

  const currentFact = LAB_FACTS[labIdx];

  const handleSelectFact = (idx: number) => {
    setLabIdx(idx % LAB_FACTS.length);
    setPulseCount((c) => c + 1);
  };

  return (
    <section
      id="curiosity-lab"
      className="py-section-sm md:py-section-lg bg-surface-container-low border-b border-outline overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-wrap items-end justify-between gap-gutter-md mb-10">
          <div>
            <span className="font-label text-label-md text-secondary uppercase">
              05 // CURIOSITY LAB
            </span>
            <h2 className="font-display text-display-md-mobile md:text-display-md text-on-surface leading-none">
              POKE THE MACHINE.
            </h2>
          </div>
          <span className="font-label text-label-sm text-on-surface-variant">
            CLICK NODES TO DISCOVER
          </span>
        </div>

        <div className="relative border border-outline bg-surface p-6 md:p-10 dot-pattern overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            {/* Floating Interactive 3D & Geometric Nodes */}
            <div className="lg:col-span-5 flex flex-col items-center justify-center gap-gutter-md relative py-4">
              <button
                id="lab-orb-trigger"
                type="button"
                aria-label="Cycle AI curiosity fact"
                onClick={() => handleSelectFact(labIdx + 1)}
                style={{
                  transform: `rotate(${(pulseCount % 4) * 6}deg)`,
                }}
                className="group relative w-52 h-52 md:w-64 md:h-64 rounded-full border-2 border-dashed border-primary p-3 transition-transform duration-card-hover hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
              >
                <ResilientImage
                  src={ASSETS.heroSculpture}
                  alt="Interactive 3D AI curiosity artifact"
                  fallbackLabel="NEURAL ORB"
                  className="w-full h-full object-cover rounded-full"
                />
                <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 px-3 py-1 bg-primary text-on-primary font-label text-label-sm font-semibold whitespace-nowrap">
                  TAP TO MUTATE ✦
                </span>
              </button>

              {/* Floating Interactive Fact Selector Pills */}
              <div className="flex flex-wrap items-center justify-center gap-gutter-sm pt-2">
                {LAB_FACTS.map((fact, idx) => {
                  const active = idx === labIdx;
                  return (
                    <button
                      key={fact.tag}
                      type="button"
                      onClick={() => handleSelectFact(idx)}
                      className={
                        active
                          ? 'px-3 py-1.5 bg-primary text-on-primary font-label text-label-sm font-semibold whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary'
                          : 'px-3 py-1.5 border border-outline bg-surface-container text-on-surface-variant hover:text-on-surface font-label text-label-sm whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary'
                      }
                    >
                      {fact.pillLabel}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Interactive Fact Display */}
            <div className="lg:col-span-7 flex flex-col gap-gutter-md bg-surface-container border border-outline p-6 md:p-8">
              <div className="flex items-center justify-between gap-gutter-sm">
                <span
                  id="lab-fact-tag"
                  className="px-2.5 py-1 bg-secondary text-on-secondary font-label text-label-sm font-semibold"
                >
                  {currentFact.tag}
                </span>
                <span id="lab-fact-year" className="font-label text-label-sm text-tertiary tabular-nums">
                  {currentFact.year}
                </span>
              </div>
              <h3
                id="lab-fact-title"
                className="font-display text-headline-lg-mobile md:text-headline-lg text-on-surface leading-tight"
              >
                {currentFact.title}
              </h3>
              <p
                id="lab-fact-body"
                className="font-body text-body-md text-on-surface-variant max-w-prose"
              >
                {currentFact.body}
              </p>
              <div className="pt-2 flex items-center justify-between border-t border-outline-variant">
                <span className="font-label text-label-sm text-on-surface-variant">
                  CURIOSITY_ENGINE // READY
                </span>
                <button
                  id="lab-next-btn"
                  type="button"
                  onClick={() => handleSelectFact(labIdx + 1)}
                  className="inline-flex items-center gap-1 font-label text-label-md text-primary hover:underline whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <span>NEXT SIGNAL</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    arrow_forward
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
