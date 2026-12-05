import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { useRef, type MouseEvent } from 'react';
import { ASSETS, MARQUEE_ITEMS } from '../data/aisaData';
import { ResilientImage } from './ResilientImage';

const HERO_EASE = [0.16, 1, 0.3, 1] as const;

export function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReduced = useReducedMotion();

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const smoothX = useSpring(rawX, { stiffness: 130, damping: 20 });
  const smoothY = useSpring(rawY, { stiffness: 130, damping: 20 });

  const badgeX = useTransform(smoothX, (v) => v * 20);
  const badgeY = useTransform(smoothY, (v) => v * 20);
  const sculptureX = useTransform(smoothX, (v) => v * -16);
  const sculptureY = useTransform(smoothY, (v) => v * -16);
  const sculptureRotateX = useTransform(smoothY, (v) => v * -8);
  const sculptureRotateY = useTransform(smoothX, (v) => v * 8);
  const starX = useTransform(smoothX, (v) => v * 30);
  const starY = useTransform(smoothY, (v) => v * 30);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const scrollSculptureY = useTransform(scrollYProgress, [0, 1], [0, 56]);
  const scrollTitleY = useTransform(scrollYProgress, [0, 1], [0, -28]);

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    rawX.set((e.clientX - rect.left) / rect.width - 0.5);
    rawY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-screen pt-20 flex flex-col justify-between bg-surface dot-pattern overflow-hidden border-b border-outline"
    >
      <div className="max-w-7xl mx-auto px-6 w-full flex-1 flex flex-col justify-center py-8 md:py-12 relative">
        {/* Top Floating Tags */}
        <div className="flex flex-wrap items-center justify-between gap-gutter-sm mb-4 relative z-30">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, x: -18, filter: 'blur(6px)' }}
            animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.55, ease: HERO_EASE }}
            className="inline-flex items-center gap-gutter-sm px-3 py-1.5 bg-surface-container border border-outline"
          >
            <ResilientImage
              src={ASSETS.logo}
              alt="AISA Crest"
              fallbackLabel="A"
              className="w-6 h-6 rounded-full object-contain bg-on-surface p-0.5"
            />
            <span className="font-label text-label-sm text-on-surface uppercase">
              MMIT, LOHEGAON // EST. 2022
            </span>
          </motion.div>

          <motion.div
            initial={prefersReduced ? false : { opacity: 0, x: 18, filter: 'blur(6px)' }}
            animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.55, delay: 0.1, ease: HERO_EASE }}
            style={prefersReduced ? undefined : { x: badgeX, y: badgeY, rotate: -2 }}
            className="px-3.5 py-1.5 bg-surface border border-tertiary text-tertiary font-label text-label-sm font-semibold"
          >
            CURIOSITY × INTELLIGENCE
          </motion.div>
        </div>

        {/* Overlapping Giant Typography & Abstract 3D Sculpture */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center relative">
          {/* Left / Overlapping Giant AISA */}
          <motion.div
            style={prefersReduced ? undefined : { y: scrollTitleY }}
            className="lg:col-span-7 relative z-20 flex flex-col gap-gutter-md lg:pr-4"
          >
            <div className="overflow-visible">
              <motion.h1
                initial={
                  prefersReduced
                    ? false
                    : { opacity: 0, y: 36, filter: 'blur(10px)' }
                }
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ duration: 0.72, delay: 0.08, ease: HERO_EASE }}
                className="font-display text-display-lg-mobile md:text-display-xl text-on-surface tracking-tighter leading-none md:scale-125 md:origin-left select-none"
              >
                AISA
                <motion.span
                  initial={prefersReduced ? false : { opacity: 0, scale: 0.4 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{
                    type: 'spring',
                    stiffness: 340,
                    damping: 16,
                    delay: 0.36,
                  }}
                  className="text-primary inline-block"
                >
                  .
                </motion.span>
              </motion.h1>
            </div>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, x: -20, filter: 'blur(4px)' }}
              animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.6, delay: 0.24, ease: HERO_EASE }}
              className="mt-2 md:mt-6 flex flex-col gap-gutter-sm max-w-md bg-surface/90 p-4 border-l-2 border-primary"
            >
              <p className="font-display text-title-lg text-on-surface">
                Student AI playground at MMIT.
              </p>
              <p className="font-body text-body-sm text-on-surface-variant">
                We question, prototype, and push intelligence forward.
              </p>
            </motion.div>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.36, ease: HERO_EASE }}
              className="flex flex-wrap items-center gap-gutter-md pt-2"
            >
              <motion.a
                href="#explore"
                whileHover={prefersReduced ? undefined : { y: -2 }}
                whileTap={prefersReduced ? undefined : { scale: 0.97 }}
                className="group relative overflow-hidden inline-flex items-center gap-gutter-sm px-6 py-4 bg-primary text-on-primary font-label text-label-lg font-semibold border-2 border-primary hover:bg-surface hover:text-primary transition-colors duration-state-change whitespace-nowrap"
              >
                <span className="relative z-10">ENTER THE LAB</span>
                <span
                  className="material-symbols-outlined text-title-md relative z-10 transition-transform duration-200 group-hover:translate-x-1.5"
                  aria-hidden="true"
                >
                  arrow_forward
                </span>
              </motion.a>
              <motion.a
                href="#team"
                whileHover={prefersReduced ? undefined : { y: -2 }}
                whileTap={prefersReduced ? undefined : { scale: 0.97 }}
                className="group inline-flex items-center gap-gutter-xs px-5 py-4 border border-outline bg-surface-container text-on-surface font-label text-label-md hover:border-secondary hover:text-secondary transition-colors duration-state-change whitespace-nowrap"
              >
                <span>MEET THE HUMANS</span>
                <span
                  aria-hidden="true"
                  className="inline-block transition-transform duration-200 group-hover:translate-x-1 text-secondary"
                >
                  →
                </span>
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Right / Abstract 3D Sculpture Partially Overlapped by Typography on Desktop */}
          <motion.div
            style={prefersReduced ? undefined : { y: scrollSculptureY }}
            className="lg:col-span-6 lg:-ml-20 mt-8 lg:mt-0 relative z-10"
          >
            <motion.div
              initial={
                prefersReduced
                  ? false
                  : { opacity: 0, scale: 0.94, clipPath: 'inset(10% 0% 10% 0%)' }
              }
              animate={{ opacity: 1, scale: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
              transition={{ duration: 0.85, delay: 0.16, ease: HERO_EASE }}
              style={
                prefersReduced
                  ? undefined
                  : {
                      x: sculptureX,
                      y: sculptureY,
                      rotateX: sculptureRotateX,
                      rotateY: sculptureRotateY,
                      transformPerspective: 1000,
                    }
              }
              className="group relative aspect-square max-w-lg mx-auto border border-outline bg-surface-container overflow-hidden"
            >
              <ResilientImage
                src={ASSETS.heroSculpture}
                alt="Abstract 3D liquid-chrome and acid-lime sculpture"
                fallbackLabel="3D SCULPTURE"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.5, ease: HERO_EASE }}
                className="absolute bottom-4 right-4 px-3 py-1.5 bg-surface/95 border border-outline font-label text-label-sm text-secondary"
              >
                [ AI &amp; DS COLLECTIVE ]
              </motion.div>
            </motion.div>

            {/* Floating Decorative Crosshair */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, scale: 0.5, rotate: -20 }}
              animate={{ opacity: 1, scale: 1, rotate: 6 }}
              transition={{
                type: 'spring',
                stiffness: 240,
                damping: 16,
                delay: 0.45,
              }}
              style={prefersReduced ? undefined : { x: starX, y: starY }}
              className="hidden md:flex items-center justify-center w-14 h-14 bg-secondary text-on-secondary font-display text-headline-md absolute -bottom-5 -left-5 border border-surface select-none animate-float"
            >
              ✦
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Kinetic Marquee (pauses gracefully on hover) */}
      <div className="group/marquee border-t border-outline bg-primary text-on-primary py-3 overflow-hidden">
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
