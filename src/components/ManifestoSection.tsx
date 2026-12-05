import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

const MANIFESTO_EASE = [0.16, 1, 0.3, 1] as const;

export function ManifestoSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const driftRight = useTransform(scrollYProgress, [0, 1], [-18, 18]);
  const driftLeft = useTransform(scrollYProgress, [0, 1], [22, -22]);

  return (
    <section
      id="manifesto"
      ref={sectionRef}
      className="py-section-sm md:py-section-lg bg-surface border-b border-outline overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 flex flex-col gap-gutter-lg">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.45, ease: MANIFESTO_EASE }}
          className="flex flex-wrap items-center justify-between gap-gutter-sm mb-4"
        >
          <span className="font-label text-label-md text-primary uppercase">
            04 // AISA MANIFESTO
          </span>
          <span className="font-label text-label-sm text-on-surface-variant">WHAT WE BELIEVE</span>
        </motion.div>

        <div className="relative flex flex-col gap-gutter-sm md:gap-0 select-none">
          <motion.div
            style={prefersReduced ? undefined : { x: driftRight }}
            className="overflow-hidden"
          >
            <motion.p
              initial={prefersReduced ? false : { y: '105%', opacity: 0 }}
              whileInView={{ y: '0%', opacity: 1 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.65, ease: MANIFESTO_EASE }}
              className="font-display text-display-md-mobile md:text-display-xl text-on-surface leading-none tracking-tighter"
            >
              THINK <span className="text-primary">DIFFERENT.</span>
            </motion.p>
          </motion.div>

          <motion.div
            style={prefersReduced ? undefined : { x: driftLeft }}
            className="md:self-end md:-mt-3 z-10"
          >
            <motion.p
              initial={prefersReduced ? false : { opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.65, delay: 0.08, ease: MANIFESTO_EASE }}
              className="font-display text-headline-lg-mobile md:text-display-lg text-on-surface leading-none"
            >
              <motion.span
                initial={prefersReduced ? false : { scale: 0.88 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ type: 'spring', stiffness: 280, damping: 18, delay: 0.2 }}
                className="bg-secondary text-on-secondary px-3 py-1 inline-block"
              >
                QUESTION
              </motion.span>{' '}
              EVERYTHING.
            </motion.p>
          </motion.div>

          <motion.p
            initial={prefersReduced ? false : { opacity: 0, x: -36 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.65, delay: 0.14, ease: MANIFESTO_EASE }}
            className="font-display text-display-md-mobile md:text-display-lg text-tertiary leading-none md:ml-16 md:-mt-2 z-20"
          >
            CREATE THE UNEXPECTED.
          </motion.p>

          <div className="flex flex-wrap items-center justify-between gap-gutter-md md:mt-4">
            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 28, filter: 'blur(6px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.65, delay: 0.2, ease: MANIFESTO_EASE }}
              className="font-display text-display-lg-mobile md:text-display-xl text-primary leading-none tracking-tighter"
            >
              SHAPE WHAT&apos;S NEXT<span className="text-on-surface">.</span>
            </motion.p>

            <motion.span
              initial={prefersReduced ? false : { opacity: 0, scale: 0.8, rotate: -6 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 2 }}
              viewport={{ once: true, amount: 0.4 }}
              whileHover={prefersReduced ? undefined : { rotate: -2, scale: 1.05 }}
              transition={{ type: 'spring', stiffness: 280, damping: 18, delay: 0.28 }}
              className="px-3 py-1.5 border border-outline bg-surface-container font-label text-label-sm text-on-surface-variant"
            >
              NO PERMISSION NEEDED
            </motion.span>
          </div>
        </div>
      </div>
    </section>
  );
}
