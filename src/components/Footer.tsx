import { motion, useReducedMotion } from 'motion/react';
import { ASSETS } from '../data/aisaData';
import { ResilientImage } from './ResilientImage';

interface FooterProps {
  onSocialClick: (channel: 'Instagram' | 'LinkedIn') => void;
}

const FOOTER_EASE = [0.16, 1, 0.3, 1] as const;

const FOOTER_LINKS = [
  { href: '#hero', label: '01. Hero', hover: 'hover:text-primary' },
  { href: '#about', label: '02. About AISA', hover: 'hover:text-primary' },
  { href: '#explore', label: '03. What We Explore', hover: 'hover:text-secondary' },
  { href: '#team', label: '04. Meet the Team', hover: 'hover:text-tertiary' },
  { href: '#manifesto', label: '05. Manifesto', hover: 'hover:text-primary' },
  { href: '#curiosity-lab', label: '06. Curiosity Lab', hover: 'hover:text-secondary' },
] as const;

export function Footer({ onSocialClick }: FooterProps) {
  const prefersReduced = useReducedMotion();

  const handleBackToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
  };

  return (
    <footer className="bg-surface text-on-surface border-t border-outline pt-14 pb-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 flex flex-col gap-gutter-xl">
        {/* Top Asymmetrical Brand & Back-to-Top Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start pb-10 border-b border-outline">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: FOOTER_EASE }}
            className="lg:col-span-6 flex flex-col gap-gutter-md"
          >
            <div className="flex items-center gap-gutter-md">
              <motion.div
                whileHover={prefersReduced ? undefined : { rotate: 14, scale: 1.06 }}
                transition={{ type: 'spring', stiffness: 320, damping: 18 }}
              >
                <ResilientImage
                  src={ASSETS.logo}
                  alt="AISA MMIT Logo"
                  fallbackLabel="AISA"
                  className="w-14 h-14 rounded-full object-contain bg-on-surface p-0.5 border border-outline shrink-0"
                />
              </motion.div>
              <span className="font-display text-display-md-mobile md:text-display-lg leading-none tracking-tighter">
                AISA<span className="text-primary">.</span>
              </span>
            </div>
            <div>
              <p className="font-display text-title-lg text-on-surface">
                Artificial Intelligence Students Association
              </p>
              <p className="font-label text-label-sm text-secondary uppercase">
                MMIT, Lohegaon • Pune • ESTD. 2022
              </p>
            </div>
          </motion.div>

          {/* Quick Navigation Links */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08, ease: FOOTER_EASE }}
            className="lg:col-span-3 flex flex-col gap-gutter-sm"
          >
            <span className="font-label text-label-sm text-on-surface-variant uppercase">
              NAVIGATE
            </span>
            {FOOTER_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`group inline-flex items-center gap-1.5 font-label text-label-md text-on-surface ${item.hover} transition-all duration-150 hover:translate-x-1`}
              >
                <span>{item.label}</span>
                <span
                  aria-hidden="true"
                  className="opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-150 text-primary"
                >
                  →
                </span>
              </a>
            ))}
          </motion.div>

          {/* Socials & Back to Top */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.16, ease: FOOTER_EASE }}
            className="lg:col-span-3 flex flex-col justify-between gap-gutter-lg h-full"
          >
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-label text-label-sm text-on-surface-variant uppercase">
                CONNECT
              </span>
              <a
                href="mailto:aisa.mmit@placeholder.edu"
                className="font-body text-body-sm text-on-surface hover:text-primary transition-colors"
              >
                aisa.mmit@placeholder.edu
              </a>
              <div className="flex items-center gap-gutter-md pt-1">
                <motion.button
                  type="button"
                  whileHover={prefersReduced ? undefined : { y: -2 }}
                  whileTap={prefersReduced ? undefined : { scale: 0.95 }}
                  onClick={() => onSocialClick('Instagram')}
                  className="font-label text-label-md text-primary hover:underline cursor-pointer"
                >
                  Instagram
                </motion.button>
                <motion.button
                  type="button"
                  whileHover={prefersReduced ? undefined : { y: -2 }}
                  whileTap={prefersReduced ? undefined : { scale: 0.95 }}
                  onClick={() => onSocialClick('LinkedIn')}
                  className="font-label text-label-md text-secondary hover:underline cursor-pointer"
                >
                  LinkedIn
                </motion.button>
              </div>
            </div>

            <motion.button
              type="button"
              onClick={handleBackToTop}
              whileHover={prefersReduced ? undefined : { y: -3 }}
              whileTap={prefersReduced ? undefined : { scale: 0.95 }}
              className="group self-start lg:self-end inline-flex items-center gap-gutter-xs px-4 py-2.5 bg-surface-container border border-outline font-label text-label-sm text-primary hover:bg-primary hover:text-on-primary transition-colors duration-state-change whitespace-nowrap cursor-pointer"
            >
              <span>BACK TO TOP</span>
              <span
                className="material-symbols-outlined text-title-md transition-transform duration-200 group-hover:-translate-y-1"
                aria-hidden="true"
              >
                arrow_upward
              </span>
            </motion.button>
          </motion.div>
        </div>

        {/* Bottom Copyright Row */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-col sm:flex-row items-center justify-between gap-gutter-sm"
        >
          <span className="font-label text-label-sm text-on-surface-variant">
            © 2026 Artificial Intelligence Students Association — MMIT, Lohegaon.
          </span>
          <span className="font-label text-label-sm text-secondary">STAY CURIOUS.</span>
        </motion.div>
      </div>
    </footer>
  );
}
