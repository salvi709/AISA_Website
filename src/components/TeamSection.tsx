import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import { EXP_TEAM, TEAM_CATEGORIES, type TeamCategory } from '../data/aisaData';
import { ResilientImage } from './ResilientImage';

const TEAM_EASE = [0.16, 1, 0.3, 1] as const;

export function TeamSection() {
  const [activeTab, setActiveTab] = useState<TeamCategory>('core');
  const [tappedMemberId, setTappedMemberId] = useState<string | null>(null);
  const prefersReduced = useReducedMotion();

  const members = EXP_TEAM[activeTab];

  const handleTabChange = (catId: TeamCategory) => {
    setActiveTab(catId);
    setTappedMemberId(null);
  };

  return (
    <section
      id="team"
      className="py-section-sm md:py-section-lg bg-surface-container-low border-b border-outline overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: TEAM_EASE }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-12"
        >
          <div>
            <span className="font-label text-label-md text-tertiary uppercase">
              03 // MEET THE TEAM
            </span>
            <h2 className="font-display text-display-md-mobile md:text-display-lg text-on-surface leading-none">
              THE HUMANS.
            </h2>
          </div>

          {/* Category Tabs with shared layoutId indicator */}
          <div
            role="tablist"
            aria-label="Team categories"
            className="flex flex-wrap items-center gap-gutter-xs"
          >
            {TEAM_CATEGORIES.map((cat) => {
              const active = cat.id === activeTab;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleTabChange(cat.id)}
                  className={`relative px-4 py-2 font-label text-label-md whitespace-nowrap cursor-pointer transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                    active
                      ? 'text-on-primary font-semibold'
                      : 'border border-outline bg-surface text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="team-tab-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className="absolute inset-0 bg-primary z-0"
                    />
                  )}
                  <span className="relative z-10">{cat.label}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Asymmetrical Editorial Portrait Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            id="exp-team-grid"
            role="tabpanel"
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: TEAM_EASE }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-gutter-lg items-end"
          >
            {members.map((m, idx) => {
              const isTapped = tappedMemberId === m.id;
              return (
                <motion.article
                  key={m.id}
                  initial={prefersReduced ? false : { opacity: 0, y: 26, scale: 0.97 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.5, delay: idx * 0.08, ease: TEAM_EASE }}
                  onClick={() => setTappedMemberId((prev) => (prev === m.id ? null : m.id))}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setTappedMemberId((prev) => (prev === m.id ? null : m.id));
                    }
                  }}
                  tabIndex={0}
                  aria-pressed={isTapped}
                  className={`${m.span} ${m.offset} group relative border ${
                    isTapped ? 'border-primary' : 'border-outline hover:border-on-surface-variant'
                  } bg-surface overflow-hidden ${m.crop} cursor-pointer transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary`}
                >
                  <div className={`${m.aspect} overflow-hidden relative bg-surface-container`}>
                    <ResilientImage
                      src={m.img}
                      alt={m.name}
                      fallbackLabel={m.role}
                      className={`w-full h-full object-cover transition-all duration-500 ease-out ${
                        isTapped
                          ? 'scale-105 brightness-105'
                          : 'group-hover:scale-105 group-hover:brightness-105'
                      }`}
                    />
                    {/* Hover Reveal Overlay on Desktop + Tap/Clean Bar on Mobile */}
                    <div
                      className={`transition-all duration-300 ease-out absolute inset-x-0 bottom-0 p-4 bg-surface/95 border-t border-outline flex items-center justify-between gap-2 ${
                        isTapped
                          ? 'opacity-100 translate-y-0 border-t-primary'
                          : 'md:opacity-0 md:translate-y-2 md:group-hover:opacity-100 md:group-hover:translate-y-0'
                      }`}
                    >
                      <div>
                        <h3 className="font-display text-title-md text-on-surface">{m.name}</h3>
                        <span className="font-label text-label-sm text-on-surface-variant uppercase">
                          {m.role}
                        </span>
                      </div>
                      <span
                        className={`px-2 py-0.5 font-label text-label-sm font-semibold ${m.badge}`}
                      >
                        AISA
                      </span>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
