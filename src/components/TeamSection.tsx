import { useState } from 'react';
import { EXP_TEAM, TEAM_CATEGORIES, type TeamCategory } from '../data/aisaData';
import { ResilientImage } from './ResilientImage';

export function TeamSection() {
  const [activeTab, setActiveTab] = useState<TeamCategory>('core');
  const members = EXP_TEAM[activeTab];

  return (
    <section
      id="team"
      className="py-section-sm md:py-section-lg bg-surface-container-low border-b border-outline"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-12">
          <div>
            <span className="font-label text-label-md text-tertiary uppercase">
              03 // MEET THE TEAM
            </span>
            <h2 className="font-display text-display-md-mobile md:text-display-lg text-on-surface leading-none">
              THE HUMANS.
            </h2>
          </div>

          {/* Category Tabs */}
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
                  onClick={() => setActiveTab(cat.id)}
                  className={
                    active
                      ? 'px-4 py-2 bg-primary text-on-primary font-label text-label-md font-semibold whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary'
                      : 'px-4 py-2 border border-outline bg-surface text-on-surface-variant hover:text-on-surface font-label text-label-md whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary'
                  }
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetrical Editorial Portrait Grid */}
        <div
          id="exp-team-grid"
          role="tabpanel"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-gutter-lg items-end"
        >
          {members.map((m) => (
            <article
              key={m.id}
              className={`${m.span} ${m.offset} group relative border border-outline bg-surface overflow-hidden ${m.crop}`}
            >
              <div className={`${m.aspect} overflow-hidden relative bg-surface-container`}>
                <ResilientImage
                  src={m.img}
                  alt={m.name}
                  fallbackLabel={m.role}
                  className="w-full h-full object-cover transition-transform duration-surface-enter group-hover:scale-105"
                />
                {/* Hover Reveal Overlay on Desktop + Clean Bar on Mobile */}
                <div className="md:opacity-0 md:translate-y-2 md:group-hover:opacity-100 md:group-hover:translate-y-0 transition-all duration-card-hover absolute inset-x-0 bottom-0 p-4 bg-surface/95 border-t border-outline flex items-center justify-between gap-2">
                  <div>
                    <h3 className="font-display text-title-md text-on-surface">{m.name}</h3>
                    <span className="font-label text-label-sm text-on-surface-variant uppercase">
                      {m.role}
                    </span>
                  </div>
                  <span className={`px-2 py-0.5 font-label text-label-sm font-semibold ${m.badge}`}>
                    AISA
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
