import { AnimatePresence, m, useScroll, useSpring } from 'motion/react';
import { useState } from 'react';
import { ASSETS } from '../data/aisaData';
import { ResilientImage } from './ResilientImage';

interface NavbarProps {
  onOpenJoin: () => void;
}

const NAV_LINKS = [
  { href: '#about', label: 'ABOUT', hoverColor: 'hover:text-primary', lineColor: 'bg-primary' },
  { href: '#explore', label: 'EXPLORE', hoverColor: 'hover:text-secondary', lineColor: 'bg-secondary' },
  { href: '#team', label: 'TEAM', hoverColor: 'hover:text-tertiary', lineColor: 'bg-tertiary' },
] as const;

export function Navbar({ onOpenJoin }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 30,
    restDelta: 0.001,
  });

  const closeMobile = () => setMobileOpen(false);

  return (
    <m.header
      id="exp-navbar"
      initial={{ opacity: 0, y: -14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 inset-x-0 z-50 bg-surface/95 backdrop-blur-xs border-b border-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-gutter-md">
        <a
          href="#hero"
          className="flex items-center gap-gutter-sm group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary shrink-0"
        >
          <m.div
            whileHover={{ rotate: 18, scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
            transition={{ type: 'spring', stiffness: 360, damping: 20 }}
          >
            <ResilientImage
              src={ASSETS.logo}
              alt="AISA Official Logo"
              fallbackLabel="A"
              loading="eager"
              decoding="sync"
              fetchPriority="high"
              className="w-9 h-9 rounded-full object-contain bg-on-surface p-0.5 border border-outline"
            />
          </m.div>
          <span className="font-display text-title-md text-on-surface tracking-tight whitespace-nowrap">
            AISA<span className="text-primary">/</span>MMIT
          </span>
        </a>

        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-gutter-xl">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`group relative py-1 font-label text-label-md text-on-surface-variant ${item.hoverColor} transition-colors duration-state-change whitespace-nowrap shrink-0`}
            >
              <span>{item.label}</span>
              <span
                aria-hidden="true"
                className={`absolute left-0 bottom-0 h-[2px] w-full ${item.lineColor} origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-200 ease-out`}
              />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-gutter-sm shrink-0">
          <m.button
            type="button"
            onClick={onOpenJoin}
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.96 }}
            transition={{ duration: 0.15 }}
            className="group hidden sm:inline-flex items-center gap-gutter-xs px-4 py-2 bg-primary text-on-primary font-label text-label-md font-semibold hover:bg-tertiary transition-colors duration-state-change whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <span>JOIN AISA</span>
            <span
              className="material-symbols-outlined text-title-md transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            >
              north_east
            </span>
          </m.button>
          <m.button
            id="exp-mobile-btn"
            type="button"
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            whileTap={{ scale: 0.92 }}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 border border-outline bg-surface-container text-on-surface cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <span id="exp-mobile-icon" className="material-symbols-outlined text-title-lg">
              {mobileOpen ? 'close' : 'menu'}
            </span>
          </m.button>
        </div>
      </div>

      {/* Scroll progress indicator */}
      <m.div
        aria-hidden="true"
        style={{ scaleX }}
        className="h-[2px] w-full bg-primary origin-left"
      />

      <AnimatePresence>
        {mobileOpen && (
          <m.div
            id="exp-mobile-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden bg-surface border-b border-outline px-6 overflow-hidden"
          >
            <nav className="flex flex-col gap-gutter-md py-6">
              {[
                { href: '#about', label: 'ABOUT AISA', color: 'hover:text-primary' },
                { href: '#explore', label: 'WHAT WE EXPLORE', color: 'hover:text-secondary' },
                { href: '#team', label: 'MEET THE TEAM', color: 'hover:text-tertiary' },
              ].map((link, idx) => (
                <m.a
                  key={link.href}
                  href={link.href}
                  onClick={closeMobile}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05, duration: 0.25 }}
                  className={`exp-nav-link font-display text-headline-md text-on-surface ${link.color}`}
                >
                  {link.label}
                </m.a>
              ))}
              <m.button
                type="button"
                whileTap={{ scale: 0.97 }}
                onClick={() => {
                  closeMobile();
                  onOpenJoin();
                }}
                className="exp-nav-link mt-2 inline-flex items-center justify-center px-5 py-3 bg-primary text-on-primary font-label text-label-lg font-semibold cursor-pointer"
              >
                JOIN AISA ↗
              </m.button>
            </nav>
          </m.div>
        )}
      </AnimatePresence>
    </m.header>
  );
}
