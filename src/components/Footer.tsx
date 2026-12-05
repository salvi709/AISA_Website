import { ASSETS } from '../data/aisaData';
import { ResilientImage } from './ResilientImage';

interface FooterProps {
  onSocialClick: (channel: 'Instagram' | 'LinkedIn') => void;
}

export function Footer({ onSocialClick }: FooterProps) {
  return (
    <footer className="bg-surface text-on-surface border-t border-outline pt-14 pb-10">
      <div className="max-w-7xl mx-auto px-6 flex flex-col gap-gutter-xl">
        {/* Top Asymmetrical Brand & Back-to-Top Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start pb-10 border-b border-outline">
          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <div className="flex items-center gap-gutter-md">
              <ResilientImage
                src={ASSETS.logo}
                alt="AISA MMIT Logo"
                fallbackLabel="AISA"
                className="w-14 h-14 rounded-full object-contain bg-on-surface p-0.5 border border-outline shrink-0"
              />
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
          </div>

          {/* Quick Navigation Links */}
          <div className="lg:col-span-3 flex flex-col gap-gutter-sm">
            <span className="font-label text-label-sm text-on-surface-variant uppercase">
              NAVIGATE
            </span>
            <a
              href="#hero"
              className="font-label text-label-md text-on-surface hover:text-primary transition-colors"
            >
              01. Hero
            </a>
            <a
              href="#about"
              className="font-label text-label-md text-on-surface hover:text-primary transition-colors"
            >
              02. About AISA
            </a>
            <a
              href="#explore"
              className="font-label text-label-md text-on-surface hover:text-secondary transition-colors"
            >
              03. What We Explore
            </a>
            <a
              href="#team"
              className="font-label text-label-md text-on-surface hover:text-tertiary transition-colors"
            >
              04. Meet the Team
            </a>
            <a
              href="#manifesto"
              className="font-label text-label-md text-on-surface hover:text-primary transition-colors"
            >
              05. Manifesto
            </a>
            <a
              href="#curiosity-lab"
              className="font-label text-label-md text-on-surface hover:text-secondary transition-colors"
            >
              06. Curiosity Lab
            </a>
          </div>

          {/* Socials & Back to Top */}
          <div className="lg:col-span-3 flex flex-col justify-between gap-gutter-lg h-full">
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-label text-label-sm text-on-surface-variant uppercase">
                CONNECT
              </span>
              <a
                href="mailto:aisa.mmit@placeholder.edu"
                className="font-body text-body-sm text-on-surface hover:text-primary"
              >
                aisa.mmit@placeholder.edu
              </a>
              <div className="flex items-center gap-gutter-md pt-1">
                <button
                  type="button"
                  onClick={() => onSocialClick('Instagram')}
                  className="font-label text-label-md text-primary hover:underline cursor-pointer"
                >
                  Instagram
                </button>
                <button
                  type="button"
                  onClick={() => onSocialClick('LinkedIn')}
                  className="font-label text-label-md text-secondary hover:underline cursor-pointer"
                >
                  LinkedIn
                </button>
              </div>
            </div>

            <a
              href="#hero"
              className="self-start lg:self-end inline-flex items-center gap-gutter-xs px-4 py-2.5 bg-surface-container border border-outline font-label text-label-sm text-primary hover:bg-primary hover:text-on-primary transition-colors duration-state-change whitespace-nowrap"
            >
              <span>BACK TO TOP</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_upward
              </span>
            </a>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-gutter-sm">
          <span className="font-label text-label-sm text-on-surface-variant">
            © 2026 Artificial Intelligence Students Association — MMIT, Lohegaon.
          </span>
          <span className="font-label text-label-sm text-secondary">STAY CURIOUS.</span>
        </div>
      </div>
    </footer>
  );
}
