import { useState } from 'react';
import { ASSETS } from '../data/aisaData';
import { ResilientImage } from './ResilientImage';

interface NavbarProps {
  onOpenJoin: () => void;
}

export function Navbar({ onOpenJoin }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const closeMobile = () => setMobileOpen(false);

  return (
    <header
      id="exp-navbar"
      className="fixed top-0 inset-x-0 z-50 bg-surface/95 border-b border-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-gutter-md">
        <a
          href="#hero"
          className="flex items-center gap-gutter-sm group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary shrink-0"
        >
          <ResilientImage
            src={ASSETS.logo}
            alt="AISA Official Logo"
            fallbackLabel="A"
            className="w-9 h-9 rounded-full object-contain bg-on-surface p-0.5 border border-outline transition-transform duration-state-change group-hover:rotate-12"
          />
          <span className="font-display text-title-md text-on-surface tracking-tight whitespace-nowrap">
            AISA<span className="text-primary">/</span>MMIT
          </span>
        </a>

        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-gutter-xl">
          <a
            href="#about"
            className="font-label text-label-md text-on-surface-variant hover:text-primary transition-colors duration-state-change whitespace-nowrap shrink-0"
          >
            ABOUT
          </a>
          <a
            href="#explore"
            className="font-label text-label-md text-on-surface-variant hover:text-secondary transition-colors duration-state-change whitespace-nowrap shrink-0"
          >
            EXPLORE
          </a>
          <a
            href="#team"
            className="font-label text-label-md text-on-surface-variant hover:text-tertiary transition-colors duration-state-change whitespace-nowrap shrink-0"
          >
            TEAM
          </a>
        </nav>

        <div className="flex items-center gap-gutter-sm shrink-0">
          <button
            type="button"
            onClick={onOpenJoin}
            className="hidden sm:inline-flex items-center gap-gutter-xs px-4 py-2 bg-primary text-on-primary font-label text-label-md font-semibold hover:bg-tertiary transition-colors duration-state-change whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <span>JOIN AISA</span>
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              north_east
            </span>
          </button>
          <button
            id="exp-mobile-btn"
            type="button"
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 border border-outline bg-surface-container text-on-surface cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <span id="exp-mobile-icon" className="material-symbols-outlined text-title-lg">
              {mobileOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="exp-mobile-drawer"
          className="md:hidden bg-surface border-b border-outline px-6 py-6"
        >
          <nav className="flex flex-col gap-gutter-md">
            <a
              href="#about"
              onClick={closeMobile}
              className="exp-nav-link font-display text-headline-md text-on-surface hover:text-primary"
            >
              ABOUT AISA
            </a>
            <a
              href="#explore"
              onClick={closeMobile}
              className="exp-nav-link font-display text-headline-md text-on-surface hover:text-secondary"
            >
              WHAT WE EXPLORE
            </a>
            <a
              href="#team"
              onClick={closeMobile}
              className="exp-nav-link font-display text-headline-md text-on-surface hover:text-tertiary"
            >
              MEET THE TEAM
            </a>
            <button
              type="button"
              onClick={() => {
                closeMobile();
                onOpenJoin();
              }}
              className="exp-nav-link mt-2 inline-flex items-center justify-center px-5 py-3 bg-primary text-on-primary font-label text-label-lg font-semibold cursor-pointer"
            >
              JOIN AISA ↗
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
