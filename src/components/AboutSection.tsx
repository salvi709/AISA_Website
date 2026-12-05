import { animate, motion, useInView, useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { TiltCard } from './TiltCard';

const REVEAL_EASE = [0.16, 1, 0.3, 1] as const;

function AnimatedYear({ target }: { target: number }) {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [displayYear, setDisplayYear] = useState(prefersReduced ? target : 2000);

  useEffect(() => {
    if (prefersReduced) {
      setDisplayYear(target);
      return;
    }
    if (!inView) return;
    const controls = animate(2000, target, {
      duration: 0.9,
      ease: REVEAL_EASE,
      onUpdate: (latest) => setDisplayYear(Math.round(latest)),
    });
    return () => controls.stop();
  }, [inView, target, prefersReduced]);

  return (
    <span
      ref={ref}
      className="font-display text-display-md-mobile md:text-display-md text-on-surface tabular-nums"
    >
      {displayYear}
    </span>
  );
}

export function AboutSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="about"
      className="py-section-sm md:py-section-lg bg-surface-container border-b border-outline overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
          {/* Left Oversized Editorial Statement */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: REVEAL_EASE }}
            className="lg:col-span-7 flex flex-col justify-between gap-gutter-lg p-6 md:p-10 bg-surface border border-outline"
          >
            <div className="flex items-center justify-between">
              <span className="font-label text-label-md text-secondary uppercase">
                01 // ABOUT AISA
              </span>
              <span className="font-label text-label-sm text-on-surface-variant">
                MMIT, LOHEGAON
              </span>
            </div>

            <h2 className="font-display text-display-md-mobile md:text-display-lg text-on-surface leading-none">
              <span className="block overflow-hidden">
                <motion.span
                  className="block"
                  initial={prefersReduced ? false : { y: '100%' }}
                  whileInView={{ y: '0%' }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.55, delay: 0.05, ease: REVEAL_EASE }}
                >
                  NOT A CLUB.
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  className="block"
                  initial={prefersReduced ? false : { y: '100%' }}
                  whileInView={{ y: '0%' }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.55, delay: 0.14, ease: REVEAL_EASE }}
                >
                  AN <span className="text-primary">OPEN</span> AI
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  className="block"
                  initial={prefersReduced ? false : { y: '100%' }}
                  whileInView={{ y: '0%' }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.55, delay: 0.23, ease: REVEAL_EASE }}
                >
                  PLAYGROUND.
                </motion.span>
              </span>
            </h2>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: 0.28, ease: REVEAL_EASE }}
              className="font-body text-body-lg text-on-surface-variant max-w-md"
            >
              Built by AI &amp; DS students who prefer shipping experiments over sitting through
              slides.
            </motion.p>
          </motion.div>

          {/* Right Stacked Asymmetric Visual Story Blocks (Mission + Vision) */}
          <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
            {/* Mission Block in Acid Lime */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: 0.1, ease: REVEAL_EASE }}
              className="flex-1 flex"
            >
              <TiltCard
                spotlightColor="rgba(9, 9, 11, 0.12)"
                maxTilt={4}
                className="group w-full p-6 md:p-8 bg-primary text-on-primary diag-stripes flex flex-col justify-between gap-gutter-md"
              >
                <div className="flex items-center justify-between">
                  <span className="font-label text-label-sm uppercase font-semibold">MISSION</span>
                  <span
                    className="material-symbols-outlined text-headline-md transition-transform duration-300 group-hover:scale-125 group-hover:-rotate-12"
                    aria-hidden="true"
                  >
                    bolt
                  </span>
                </div>
                <p className="font-display text-headline-md leading-tight mt-4">
                  Turn classroom curiosity into working prototypes.
                </p>
              </TiltCard>
            </motion.div>

            {/* Vision + Culture Split */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg">
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: 0.2, ease: REVEAL_EASE }}
              >
                <TiltCard
                  spotlightColor="rgba(255, 255, 255, 0.14)"
                  maxTilt={5}
                  className="h-full p-6 bg-secondary text-on-secondary flex flex-col justify-between gap-gutter-md"
                >
                  <span className="font-label text-label-sm uppercase font-semibold">VISION</span>
                  <p className="font-display text-title-lg leading-snug mt-2">
                    Fearless student research culture.
                  </p>
                </TiltCard>
              </motion.div>

              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: 0.28, ease: REVEAL_EASE }}
              >
                <TiltCard
                  spotlightColor="rgba(255, 112, 77, 0.14)"
                  maxTilt={5}
                  className="group h-full p-6 bg-surface border border-outline hover:border-tertiary transition-colors duration-200 flex flex-col justify-between gap-gutter-md"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-label text-label-sm text-tertiary uppercase">SINCE</span>
                    <span
                      aria-hidden="true"
                      className="font-label text-label-sm text-on-surface-variant opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                    >
                      [ ESTD ]
                    </span>
                  </div>
                  <AnimatedYear target={2022} />
                </TiltCard>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
