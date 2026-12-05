import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import { EXPLORE_TRACKS, type ExploreTrack } from '../data/aisaData';
import { TiltCard } from './TiltCard';

interface ExploreSectionProps {
  onSelectTrackToJoin: (trackTitle: string) => void;
}

const CARD_EASE = [0.16, 1, 0.3, 1] as const;

export function ExploreSection({ onSelectTrackToJoin }: ExploreSectionProps) {
  const [selectedTrack, setSelectedTrack] = useState<ExploreTrack | null>(null);
  const prefersReduced = useReducedMotion();

  const ai = EXPLORE_TRACKS[0];
  const ml = EXPLORE_TRACKS[1];
  const genai = EXPLORE_TRACKS[2];
  const ds = EXPLORE_TRACKS[3];
  const cv = EXPLORE_TRACKS[4];
  const robotics = EXPLORE_TRACKS[5];

  const handleCardKey = (track: ExploreTrack) => (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setSelectedTrack(track);
    }
  };

  return (
    <section
      id="explore"
      className="py-section-sm md:py-section-lg bg-surface border-b border-outline overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: CARD_EASE }}
          className="flex flex-wrap items-end justify-between gap-gutter-md mb-12"
        >
          <div>
            <span className="font-label text-label-md text-primary uppercase">
              02 // WHAT WE EXPLORE
            </span>
            <h2 className="font-display text-display-md-mobile md:text-display-lg text-on-surface leading-none">
              SIX RABBIT HOLES.
            </h2>
          </div>
          <span className="font-label text-label-sm text-on-surface-variant">
            IRREGULAR LABS // MMIT
          </span>
        </motion.div>

        {/* Irregular Bento Grid — Each card has its own signature interaction */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-md">
          {/* 01. Artificial Intelligence — Neural node mesh + badge arrow expansion */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.04, ease: CARD_EASE }}
            className="md:col-span-7 flex"
          >
            <TiltCard
              onClick={() => setSelectedTrack(ai)}
              onKeyDown={handleCardKey(ai)}
              tabIndex={0}
              role="button"
              ariaLabel={`Inspect ${ai.title} lab track`}
              spotlightColor="rgba(9, 9, 11, 0.12)"
              maxTilt={4}
              className="group w-full p-6 md:p-8 bg-primary text-on-primary min-h-[260px] overflow-hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-surface"
            >
              {/* Subtle neural constellation geometry on hover */}
              <svg
                aria-hidden="true"
                viewBox="0 0 180 120"
                className="pointer-events-none absolute right-2 top-8 w-44 h-28 opacity-0 group-hover:opacity-20 transition-opacity duration-300"
              >
                <line x1="20" y1="30" x2="90" y2="20" stroke="#09090B" strokeWidth="1.5" />
                <line x1="90" y1="20" x2="150" y2="65" stroke="#09090B" strokeWidth="1.5" />
                <line x1="20" y1="30" x2="70" y2="90" stroke="#09090B" strokeWidth="1.5" />
                <line x1="70" y1="90" x2="150" y2="65" stroke="#09090B" strokeWidth="1.5" />
                <circle cx="20" cy="30" r="4" fill="#09090B" />
                <circle cx="90" cy="20" r="5" fill="#09090B" />
                <circle cx="70" cy="90" r="4" fill="#09090B" />
                <circle cx="150" cy="65" r="5" fill="#09090B" />
              </svg>

              <div className="flex items-start justify-between">
                <span className="font-label text-label-md font-semibold">{ai.code}</span>
                <span className="inline-flex items-center gap-1 font-label text-label-sm border border-on-primary px-2 py-0.5 select-none transition-transform duration-200 group-hover:-translate-y-0.5">
                  <span>AI</span>
                  <span
                    aria-hidden="true"
                    className="inline-block max-w-0 overflow-hidden opacity-0 group-hover:max-w-4 group-hover:opacity-100 transition-all duration-200"
                  >
                    ↗
                  </span>
                </span>
              </div>
              <div className="flex flex-col gap-gutter-xs mt-8">
                <h3 className="font-display text-headline-lg-mobile md:text-headline-lg leading-tight transition-transform duration-200 group-hover:translate-x-1">
                  {ai.title}
                </h3>
                <p className="font-body text-body-md opacity-90 max-w-md">{ai.description}</p>
              </div>
            </TiltCard>
          </motion.div>

          {/* 02. Machine Learning — Rotating gradient-descent ring + model icon spin */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.1, ease: CARD_EASE }}
            className="md:col-span-5 md:row-span-2 flex"
          >
            <TiltCard
              onClick={() => setSelectedTrack(ml)}
              onKeyDown={handleCardKey(ml)}
              tabIndex={0}
              role="button"
              ariaLabel={`Inspect ${ml.title} lab track`}
              spotlightColor="rgba(155, 114, 255, 0.16)"
              maxTilt={4}
              className="group w-full p-6 md:p-8 bg-surface-container border border-outline hover:border-secondary transition-colors duration-200 min-h-[300px] dot-pattern cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
            >
              <div className="flex items-start justify-between">
                <span className="px-2.5 py-1 bg-secondary text-on-secondary font-label text-label-sm font-semibold">
                  {ml.code}
                </span>
                <span
                  className="material-symbols-outlined text-headline-lg text-secondary transition-transform duration-500 ease-out group-hover:rotate-180"
                  aria-hidden="true"
                >
                  model_training
                </span>
              </div>
              <div className="my-auto py-8 flex items-center justify-center relative">
                <div className="w-28 h-28 rounded-full border-2 border-dashed border-secondary flex items-center justify-center transition-transform duration-700 ease-out group-hover:rotate-90 group-hover:scale-95">
                  <span className="font-label text-label-md text-secondary transition-transform duration-700 group-hover:-rotate-90">
                    ∇ LOSS
                  </span>
                </div>
                <div
                  aria-hidden="true"
                  className="w-36 h-36 rounded-full border border-secondary/30 absolute scale-75 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-500 ease-out"
                />
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-display text-headline-lg-mobile md:text-headline-lg text-on-surface leading-tight">
                  {ml.title}
                </h3>
                <p className="font-body text-body-sm text-on-surface-variant text-balance">
                  {ml.description}
                </p>
              </div>
            </TiltCard>
          </motion.div>

          {/* 03. Generative AI — Diagonal sheen + sparkle rotation */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.14, ease: CARD_EASE }}
            className="md:col-span-4 flex"
          >
            <TiltCard
              onClick={() => setSelectedTrack(genai)}
              onKeyDown={handleCardKey(genai)}
              tabIndex={0}
              role="button"
              ariaLabel={`Inspect ${genai.title} lab track`}
              spotlightColor="rgba(242, 240, 233, 0.22)"
              maxTilt={6}
              className="group w-full p-6 bg-tertiary text-on-tertiary min-h-[220px] overflow-hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-surface"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-y-8 -left-full w-1/2 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-[-20deg] group-hover:translate-x-[350%] transition-transform duration-700 ease-out"
              />
              <div className="flex items-center justify-between">
                <span className="font-label text-label-sm font-semibold">{genai.code}</span>
                <span
                  className="material-symbols-outlined text-title-lg transition-transform duration-300 group-hover:rotate-45 group-hover:scale-125"
                  aria-hidden="true"
                >
                  auto_awesome
                </span>
              </div>
              <div className="mt-6">
                <h3 className="font-display text-headline-md leading-tight">{genai.title}</h3>
                <p className="font-body text-body-sm mt-1 opacity-90">{genai.description}</p>
              </div>
            </TiltCard>
          </motion.div>

          {/* 04. Data Science — Live reactive telemetry equalizer bars */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.18, ease: CARD_EASE }}
            className="md:col-span-3 flex"
          >
            <TiltCard
              onClick={() => setSelectedTrack(ds)}
              onKeyDown={handleCardKey(ds)}
              tabIndex={0}
              role="button"
              ariaLabel={`Inspect ${ds.title} lab track`}
              spotlightColor="rgba(183, 255, 74, 0.14)"
              maxTilt={6}
              className="group w-full p-6 bg-surface-container-high border border-outline hover:border-primary transition-colors duration-200 min-h-[220px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <span className="font-label text-label-sm text-primary">{ds.code}</span>
              <div className="my-4 flex items-end gap-1.5 h-10" aria-hidden="true">
                <span className="w-2 h-4 bg-primary origin-bottom transition-transform duration-300 ease-out group-hover:scale-y-[2.1]" />
                <span className="w-2 h-8 bg-secondary origin-bottom transition-transform duration-300 delay-75 ease-out group-hover:scale-y-[0.55]" />
                <span className="w-2 h-6 bg-tertiary origin-bottom transition-transform duration-300 delay-100 ease-out group-hover:scale-y-[1.6]" />
                <span className="w-2 h-10 bg-primary origin-bottom transition-transform duration-300 delay-150 ease-out group-hover:scale-y-[0.7]" />
              </div>
              <div>
                <h3 className="font-display text-title-lg text-on-surface">{ds.title}</h3>
                <p className="font-body text-body-sm text-on-surface-variant">{ds.description}</p>
              </div>
            </TiltCard>
          </motion.div>

          {/* 05. Computer Vision — Bounding box reticle lock-on */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.22, ease: CARD_EASE }}
            className="md:col-span-5 flex"
          >
            <TiltCard
              onClick={() => setSelectedTrack(cv)}
              onKeyDown={handleCardKey(cv)}
              tabIndex={0}
              role="button"
              ariaLabel={`Inspect ${cv.title} lab track`}
              spotlightColor="rgba(9, 9, 11, 0.14)"
              maxTilt={5}
              className="group w-full p-6 md:p-8 bg-secondary text-on-secondary min-h-[220px] overflow-hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-surface"
            >
              {/* Reticle corner brackets locking in on hover */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-on-secondary opacity-0 group-hover:opacity-100 group-hover:translate-x-1 group-hover:translate-y-1 transition-all duration-200"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 border-on-secondary opacity-0 group-hover:opacity-100 group-hover:-translate-x-1 group-hover:-translate-y-1 transition-all duration-200"
              />

              <div className="flex items-center justify-between">
                <span className="font-label text-label-sm font-semibold">{cv.code}</span>
                <span className="font-label text-label-sm border border-on-secondary px-2 py-0.5 transition-all duration-200 group-hover:tracking-widest">
                  [ BBOX ]
                </span>
              </div>
              <div className="mt-6">
                <h3 className="font-display text-headline-md leading-tight">{cv.title}</h3>
                <p className="font-body text-body-sm mt-1 opacity-90">{cv.description}</p>
              </div>
            </TiltCard>
          </motion.div>

          {/* 06. Robotics & Automation — Mechanical edge sweep + hardware tag snap */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.26, ease: CARD_EASE }}
            className="md:col-span-7 flex"
          >
            <TiltCard
              onClick={() => setSelectedTrack(robotics)}
              onKeyDown={handleCardKey(robotics)}
              tabIndex={0}
              role="button"
              ariaLabel={`Inspect ${robotics.title} lab track`}
              spotlightColor="rgba(255, 112, 77, 0.14)"
              maxTilt={4}
              className="group w-full p-6 md:p-8 bg-surface-container border border-outline hover:border-tertiary transition-colors duration-200 min-h-[220px] overflow-hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 left-0 h-[2px] w-full bg-tertiary origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out"
              />
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md h-full">
                <div className="flex flex-col gap-gutter-xs max-w-md">
                  <span className="font-label text-label-sm text-tertiary">{robotics.code}</span>
                  <h3 className="font-display text-headline-lg-mobile md:text-headline-lg text-on-surface leading-tight">
                    {robotics.title}
                  </h3>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    {robotics.description}
                  </p>
                </div>
                <div className="self-start sm:self-end px-4 py-2 bg-surface border border-outline group-hover:border-tertiary group-hover:bg-tertiary group-hover:text-on-tertiary font-label text-label-sm text-primary whitespace-nowrap transition-all duration-200 group-hover:translate-x-0.5">
                  HARDWARE × CODE
                </div>
              </div>
            </TiltCard>
          </motion.div>
        </div>
      </div>

      {/* Interactive Lab Track Brief Modal */}
      <AnimatePresence>
        {selectedTrack && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-surface/85 backdrop-blur-xs flex items-center justify-center p-4"
            onClick={() => setSelectedTrack(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="track-modal-title"
          >
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: 10, scale: 0.97 }}
              transition={{ duration: 0.26, ease: CARD_EASE }}
              className="w-full max-w-xl bg-surface-container border border-outline p-6 md:p-8 flex flex-col gap-gutter-lg"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-gutter-sm border-b border-outline-variant pb-4">
                <span className="font-label text-label-sm text-primary uppercase">
                  {selectedTrack.code}
                </span>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.92 }}
                  onClick={() => setSelectedTrack(null)}
                  aria-label="Close track details"
                  className="w-9 h-9 border border-outline bg-surface text-on-surface hover:border-primary hover:text-primary inline-flex items-center justify-center cursor-pointer"
                >
                  <span className="material-symbols-outlined text-title-md">close</span>
                </motion.button>
              </div>

              <div>
                <h3
                  id="track-modal-title"
                  className="font-display text-headline-lg-mobile md:text-headline-lg text-on-surface leading-tight"
                >
                  {selectedTrack.title}
                </h3>
                <p className="font-body text-body-md text-on-surface-variant mt-2">
                  {selectedTrack.description}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <div className="p-4 bg-surface border border-outline-variant">
                  <span className="font-label text-label-sm text-secondary uppercase block mb-2">
                    FOCUS AREAS
                  </span>
                  <ul className="flex flex-col gap-1.5 font-body text-body-sm text-on-surface">
                    {selectedTrack.focusAreas.map((area) => (
                      <li key={area} className="flex items-center gap-2">
                        <span className="text-primary font-label">›</span>
                        <span>{area}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="p-4 bg-surface border border-outline-variant">
                  <span className="font-label text-label-sm text-tertiary uppercase block mb-2">
                    STARTER STACK
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {selectedTrack.starterStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 bg-surface-container-high border border-outline font-label text-label-sm text-on-surface"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-4 bg-surface border border-outline-variant">
                <span className="font-label text-label-sm text-on-surface-variant uppercase block mb-1">
                  ACTIVE STUDENT EXPERIMENT
                </span>
                <p className="font-body text-body-md text-on-surface">
                  {selectedTrack.activeExperiment}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-end gap-gutter-sm pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedTrack(null)}
                  className="px-4 py-2.5 border border-outline bg-surface text-on-surface-variant hover:text-on-surface font-label text-label-md cursor-pointer"
                >
                  CLOSE
                </button>
                <motion.button
                  type="button"
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => {
                    const title = selectedTrack.title;
                    setSelectedTrack(null);
                    onSelectTrackToJoin(title);
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-on-primary font-label text-label-md font-semibold hover:bg-tertiary transition-colors cursor-pointer"
                >
                  <span>JOIN THIS TRACK</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    north_east
                  </span>
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
