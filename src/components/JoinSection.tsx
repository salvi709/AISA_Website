import { motion, useReducedMotion } from 'motion/react';

interface JoinSectionProps {
  onOpenJoin: () => void;
  onSocialClick: (channel: 'Instagram' | 'LinkedIn') => void;
}

const JOIN_EASE = [0.16, 1, 0.3, 1] as const;

export function JoinSection({ onOpenJoin, onSocialClick }: JoinSectionProps) {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="join"
      className="py-section-sm md:py-section-lg bg-primary text-on-primary border-b border-surface overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 flex flex-col gap-gutter-xl">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, ease: JOIN_EASE }}
          className="flex flex-wrap items-center justify-between gap-gutter-sm"
        >
          <span className="font-label text-label-md font-semibold uppercase">06 // YOUR MOVE</span>
          <span className="font-label text-label-sm px-3 py-1 bg-surface text-primary">
            MMIT, LOHEGAON
          </span>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-end">
          <div className="lg:col-span-8">
            <motion.h2
              initial={prefersReduced ? false : { opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, ease: JOIN_EASE }}
              className="font-display text-display-lg-mobile md:text-display-xl leading-none tracking-tighter"
            >
              JOIN
              <br />
              AISA
              <motion.span
                initial={prefersReduced ? false : { scale: 0.5, rotate: -15 }}
                whileInView={{ scale: 1, rotate: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ type: 'spring', stiffness: 300, damping: 16, delay: 0.2 }}
                className="bg-surface text-tertiary px-2 inline-block"
              >
                .
              </motion.span>
            </motion.h2>
          </div>

          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.1, ease: JOIN_EASE }}
            className="lg:col-span-4 flex flex-col gap-gutter-md lg:pb-3"
          >
            <p className="font-display text-headline-md leading-tight">
              Curious minds wanted. No gatekeeping.
            </p>
            <motion.button
              type="button"
              onClick={onOpenJoin}
              whileHover={prefersReduced ? undefined : { y: -2 }}
              whileTap={prefersReduced ? undefined : { scale: 0.97 }}
              className="group inline-flex items-center justify-between px-6 py-4 bg-surface text-on-surface font-label text-label-lg hover:bg-tertiary hover:text-on-tertiary transition-colors duration-state-change cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-surface"
            >
              <span>APPLY / CONNECT</span>
              <span
                className="material-symbols-outlined text-title-lg transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1"
                aria-hidden="true"
              >
                north_east
              </span>
            </motion.button>
            <div className="flex flex-wrap items-center gap-gutter-md pt-2 font-label text-label-sm">
              <a href="mailto:aisa.mmit@placeholder.edu" className="underline hover:opacity-75">
                aisa.mmit@placeholder.edu
              </a>
              <span aria-hidden="true">•</span>
              <button
                type="button"
                onClick={() => onSocialClick('Instagram')}
                className="hover:underline cursor-pointer transition-transform duration-150 hover:-translate-y-0.5"
              >
                IG
              </button>
              <button
                type="button"
                onClick={() => onSocialClick('LinkedIn')}
                className="hover:underline cursor-pointer transition-transform duration-150 hover:-translate-y-0.5"
              >
                LI
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
