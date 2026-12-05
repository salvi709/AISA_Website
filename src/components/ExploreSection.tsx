import { useState } from 'react';
import { EXPLORE_TRACKS, type ExploreTrack } from '../data/aisaData';

interface ExploreSectionProps {
  onSelectTrackToJoin: (trackTitle: string) => void;
}

export function ExploreSection({ onSelectTrackToJoin }: ExploreSectionProps) {
  const [selectedTrack, setSelectedTrack] = useState<ExploreTrack | null>(null);

  const ai = EXPLORE_TRACKS[0];
  const ml = EXPLORE_TRACKS[1];
  const genai = EXPLORE_TRACKS[2];
  const ds = EXPLORE_TRACKS[3];
  const cv = EXPLORE_TRACKS[4];
  const robotics = EXPLORE_TRACKS[5];

  return (
    <section
      id="explore"
      className="py-section-sm md:py-section-lg bg-surface border-b border-outline"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-wrap items-end justify-between gap-gutter-md mb-12">
          <div>
            <span className="font-label text-label-md text-primary uppercase">
              02 // WHAT WE EXPLORE
            </span>
            <h2 className="font-display text-display-md-mobile md:text-display-lg text-on-surface leading-none">
              SIX RABBIT HOLES.
            </h2>
          </div>
          <span className="font-label text-label-sm text-on-surface-variant">
            IRREGULAR LABS // MMIT
          </span>
        </div>

        {/* Irregular Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-md">
          {/* 01. Artificial Intelligence */}
          <article
            onClick={() => setSelectedTrack(ai)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setSelectedTrack(ai);
              }
            }}
            tabIndex={0}
            role="button"
            aria-label={`Inspect ${ai.title} lab track`}
            className="md:col-span-7 tilt-card p-6 md:p-8 bg-primary text-on-primary flex flex-col justify-between min-h-[260px] relative overflow-hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-surface"
          >
            <div className="flex items-start justify-between">
              <span className="font-label text-label-md font-semibold">{ai.code}</span>
              <span className="font-label text-label-sm border border-on-primary px-2 py-0.5 select-none">
                AI
              </span>
            </div>
            <div className="flex flex-col gap-gutter-xs mt-8">
              <h3 className="font-display text-headline-lg-mobile md:text-headline-lg leading-tight">
                {ai.title}
              </h3>
              <p className="font-body text-body-md opacity-90 max-w-md">{ai.description}</p>
            </div>
          </article>

          {/* 02. Machine Learning */}
          <article
            onClick={() => setSelectedTrack(ml)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setSelectedTrack(ml);
              }
            }}
            tabIndex={0}
            role="button"
            aria-label={`Inspect ${ml.title} lab track`}
            className="md:col-span-5 md:row-span-2 tilt-card p-6 md:p-8 bg-surface-container border border-outline flex flex-col justify-between min-h-[300px] dot-pattern cursor-pointer hover:border-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
          >
            <div className="flex items-start justify-between">
              <span className="px-2.5 py-1 bg-secondary text-on-secondary font-label text-label-sm font-semibold">
                {ml.code}
              </span>
              <span className="material-symbols-outlined text-headline-lg text-secondary" aria-hidden="true">
                model_training
              </span>
            </div>
            <div className="my-auto py-8 flex items-center justify-center">
              <div className="w-28 h-28 rounded-full border-2 border-dashed border-secondary flex items-center justify-center">
                <span className="font-label text-label-md text-secondary">∇ LOSS</span>
              </div>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <h3 className="font-display text-headline-lg-mobile md:text-headline-lg text-on-surface leading-tight">
                {ml.title}
              </h3>
              <p className="font-body text-body-sm text-on-surface-variant text-balance">
                {ml.description}
              </p>
            </div>
          </article>

          {/* 03. Generative AI */}
          <article
            onClick={() => setSelectedTrack(genai)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setSelectedTrack(genai);
              }
            }}
            tabIndex={0}
            role="button"
            aria-label={`Inspect ${genai.title} lab track`}
            className="md:col-span-4 tilt-card p-6 bg-tertiary text-on-tertiary flex flex-col justify-between min-h-[220px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-surface"
          >
            <div className="flex items-center justify-between">
              <span className="font-label text-label-sm font-semibold">{genai.code}</span>
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                auto_awesome
              </span>
            </div>
            <div className="mt-6">
              <h3 className="font-display text-headline-md leading-tight">{genai.title}</h3>
              <p className="font-body text-body-sm mt-1 opacity-90">{genai.description}</p>
            </div>
          </article>

          {/* 04. Data Science */}
          <article
            onClick={() => setSelectedTrack(ds)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setSelectedTrack(ds);
              }
            }}
            tabIndex={0}
            role="button"
            aria-label={`Inspect ${ds.title} lab track`}
            className="md:col-span-3 tilt-card p-6 bg-surface-container-high border border-outline flex flex-col justify-between min-h-[220px] cursor-pointer hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <span className="font-label text-label-sm text-primary">{ds.code}</span>
            <div className="my-4 flex items-end gap-1.5 h-10" aria-hidden="true">
              <span className="w-2 h-4 bg-primary" />
              <span className="w-2 h-8 bg-secondary" />
              <span className="w-2 h-6 bg-tertiary" />
              <span className="w-2 h-10 bg-primary" />
            </div>
            <div>
              <h3 className="font-display text-title-lg text-on-surface">{ds.title}</h3>
              <p className="font-body text-body-sm text-on-surface-variant">{ds.description}</p>
            </div>
          </article>

          {/* 05. Computer Vision */}
          <article
            onClick={() => setSelectedTrack(cv)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setSelectedTrack(cv);
              }
            }}
            tabIndex={0}
            role="button"
            aria-label={`Inspect ${cv.title} lab track`}
            className="md:col-span-5 tilt-card p-6 md:p-8 bg-secondary text-on-secondary flex flex-col justify-between min-h-[220px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-surface"
          >
            <div className="flex items-center justify-between">
              <span className="font-label text-label-sm font-semibold">{cv.code}</span>
              <span className="font-label text-label-sm border border-on-secondary px-2 py-0.5">
                [ BBOX ]
              </span>
            </div>
            <div className="mt-6">
              <h3 className="font-display text-headline-md leading-tight">{cv.title}</h3>
              <p className="font-body text-body-sm mt-1 opacity-90">{cv.description}</p>
            </div>
          </article>

          {/* 06. Robotics & Automation */}
          <article
            onClick={() => setSelectedTrack(robotics)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setSelectedTrack(robotics);
              }
            }}
            tabIndex={0}
            role="button"
            aria-label={`Inspect ${robotics.title} lab track`}
            className="md:col-span-7 tilt-card p-6 md:p-8 bg-surface-container border border-outline flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md min-h-[220px] cursor-pointer hover:border-tertiary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary"
          >
            <div className="flex flex-col gap-gutter-xs max-w-md">
              <span className="font-label text-label-sm text-tertiary">{robotics.code}</span>
              <h3 className="font-display text-headline-lg-mobile md:text-headline-lg text-on-surface leading-tight">
                {robotics.title}
              </h3>
              <p className="font-body text-body-sm text-on-surface-variant">
                {robotics.description}
              </p>
            </div>
            <div className="self-start sm:self-end px-4 py-2 bg-surface border border-outline font-label text-label-sm text-primary whitespace-nowrap">
              HARDWARE × CODE
            </div>
          </article>
        </div>
      </div>

      {/* Interactive Lab Track Brief Modal */}
      {selectedTrack && (
        <div
          className="fixed inset-0 z-50 bg-surface/85 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelectedTrack(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="track-modal-title"
        >
          <div
            className="w-full max-w-xl bg-surface-container border border-outline p-6 md:p-8 flex flex-col gap-gutter-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-gutter-sm border-b border-outline-variant pb-4">
              <span className="font-label text-label-sm text-primary uppercase">
                {selectedTrack.code}
              </span>
              <button
                type="button"
                onClick={() => setSelectedTrack(null)}
                aria-label="Close track details"
                className="w-9 h-9 border border-outline bg-surface text-on-surface hover:border-primary hover:text-primary inline-flex items-center justify-center cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md">close</span>
              </button>
            </div>

            <div>
              <h3
                id="track-modal-title"
                className="font-display text-headline-lg-mobile md:text-headline-lg text-on-surface leading-tight"
              >
                {selectedTrack.title}
              </h3>
              <p className="font-body text-body-md text-on-surface-variant mt-2">
                {selectedTrack.description}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <div className="p-4 bg-surface border border-outline-variant">
                <span className="font-label text-label-sm text-secondary uppercase block mb-2">
                  FOCUS AREAS
                </span>
                <ul className="flex flex-col gap-1.5 font-body text-body-sm text-on-surface">
                  {selectedTrack.focusAreas.map((area) => (
                    <li key={area} className="flex items-center gap-2">
                      <span className="text-primary font-label">›</span>
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="p-4 bg-surface border border-outline-variant">
                <span className="font-label text-label-sm text-tertiary uppercase block mb-2">
                  STARTER STACK
                </span>
                <div className="flex flex-wrap gap-2">
                  {selectedTrack.starterStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 bg-surface-container-high border border-outline font-label text-label-sm text-on-surface"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-4 bg-surface border border-outline-variant">
              <span className="font-label text-label-sm text-on-surface-variant uppercase block mb-1">
                ACTIVE STUDENT EXPERIMENT
              </span>
              <p className="font-body text-body-md text-on-surface">
                {selectedTrack.activeExperiment}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-gutter-sm pt-2">
              <button
                type="button"
                onClick={() => setSelectedTrack(null)}
                className="px-4 py-2.5 border border-outline bg-surface text-on-surface-variant hover:text-on-surface font-label text-label-md cursor-pointer"
              >
                CLOSE
              </button>
              <button
                type="button"
                onClick={() => {
                  const title = selectedTrack.title;
                  setSelectedTrack(null);
                  onSelectTrackToJoin(title);
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-on-primary font-label text-label-md font-semibold hover:bg-tertiary transition-colors cursor-pointer"
              >
                <span>JOIN THIS TRACK</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  north_east
                </span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
