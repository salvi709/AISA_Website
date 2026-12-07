import { AnimatePresence, m, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import { ASSETS, LAB_FACTS } from '../data/aisaData';
import { ResilientImage } from './ResilientImage';

const LAB_EASE = [0.16, 1, 0.3, 1] as const;

export function CuriosityLabSection() {
  const [labIdx, setLabIdx] = useState(0);
  const [pulseCount, setPulseCount] = useState(0);
  const prefersReduced = useReducedMotion();

  const currentFact = LAB_FACTS[labIdx];

  const handleSelectFact = (idx: number) => {
    setLabIdx(idx % LAB_FACTS.length);
    setPulseCount((c) => c + 1);
  };

  return (
    <section
      id="curiosity-lab"
      className="cv-section py-section-sm md:py-section-lg bg-surface-container-low border-b border-outline overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6">
        <m.div
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: LAB_EASE }}
          className="flex flex-wrap items-end justify-between gap-gutter-md mb-10"
        >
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
        </m.div>

        <m.div
          initial={prefersReduced ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: LAB_EASE }}
          className="relative border border-outline bg-surface p-6 md:p-10 dot-pattern overflow-hidden"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            {/* Floating Interactive 3D & Geometric Nodes */}
            <div className="lg:col-span-5 flex flex-col items-center justify-center gap-gutter-md relative py-4">
              <div className="relative flex items-center justify-center">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-3 rounded-full border border-dashed border-secondary/40 animate-orbit-slow"
                />

                <m.button
                  id="lab-orb-trigger"
                  type="button"
                  aria-label="Cycle AI curiosity fact"
                  onClick={() => handleSelectFact(labIdx + 1)}
                  animate={prefersReduced ? undefined : { rotate: pulseCount * 35 }}
                  whileHover={prefersReduced ? undefined : { scale: 1.05 }}
                  whileTap={prefersReduced ? undefined : { scale: 0.93 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                  className="group relative w-52 h-52 md:w-64 md:h-64 rounded-full border-2 border-dashed border-primary p-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
                >
                  <ResilientImage
                    src={ASSETS.heroSculpture}
                    alt="Interactive 3D AI curiosity artifact"
                    fallbackLabel="NEURAL ORB"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover rounded-full transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <span
                    style={{ transform: `rotate(${-pulseCount * 35}deg)` }}
                    className="absolute -bottom-2 left-1/2 -translate-x-1/2 px-3 py-1 bg-primary text-on-primary font-label text-label-sm font-semibold whitespace-nowrap transition-colors duration-150 group-hover:bg-tertiary group-hover:text-on-tertiary"
                  >
                    TAP TO MUTATE ✦
                  </span>
                </m.button>
              </div>

              {/* Floating Interactive Fact Selector Pills */}
              <div className="flex flex-wrap items-center justify-center gap-gutter-sm pt-2">
                {LAB_FACTS.map((fact, idx) => {
                  const active = idx === labIdx;
                  return (
                    <m.button
                      key={fact.tag}
                      type="button"
                      whileTap={prefersReduced ? undefined : { scale: 0.95 }}
                      onClick={() => handleSelectFact(idx)}
                      className={`px-3 py-1.5 font-label text-label-sm whitespace-nowrap cursor-pointer transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                        active
                          ? 'bg-primary text-on-primary font-semibold'
                          : 'border border-outline bg-surface-container text-on-surface-variant hover:text-on-surface'
                      }`}
                    >
                      {fact.pillLabel}
                    </m.button>
                  );
                })}
              </div>
            </div>

            {/* Interactive Fact Display */}
            <div className="lg:col-span-7 flex flex-col gap-gutter-md bg-surface-container border border-outline p-6 md:p-8 min-h-[260px] justify-between">
              <AnimatePresence mode="wait">
                <m.div
                  key={currentFact.tag}
                  initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, y: -10 }}
                  transition={{ duration: 0.22, ease: LAB_EASE }}
                  className="flex flex-col gap-gutter-md"
                >
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <span
                      id="lab-fact-tag"
                      className="px-2.5 py-1 bg-secondary text-on-secondary font-label text-label-sm font-semibold"
                    >
                      {currentFact.tag}
                    </span>
                    <span
                      id="lab-fact-year"
                      className="font-label text-label-sm text-tertiary tabular-nums"
                    >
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
                </m.div>
              </AnimatePresence>

              <div className="pt-2 flex items-center justify-between border-t border-outline-variant">
                <span className="font-label text-label-sm text-on-surface-variant">
                  CURIOSITY_ENGINE // READY
                </span>
                <m.button
                  id="lab-next-btn"
                  type="button"
                  whileTap={prefersReduced ? undefined : { scale: 0.95 }}
                  onClick={() => handleSelectFact(labIdx + 1)}
                  className="group inline-flex items-center gap-1 font-label text-label-md text-primary hover:underline whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <span>NEXT SIGNAL</span>
                  <span
                    className="material-symbols-outlined text-title-md transition-transform duration-150 group-hover:translate-x-1"
                    aria-hidden="true"
                  >
                    arrow_forward
                  </span>
                </m.button>
              </div>
            </div>
          </div>
        </m.div>
      </div>
    </section>
  );
}
