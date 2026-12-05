interface JoinSectionProps {
  onOpenJoin: () => void;
  onSocialClick: (channel: 'Instagram' | 'LinkedIn') => void;
}

export function JoinSection({ onOpenJoin, onSocialClick }: JoinSectionProps) {
  return (
    <section
      id="join"
      className="py-section-sm md:py-section-lg bg-primary text-on-primary border-b border-surface overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 flex flex-col gap-gutter-xl">
        <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
          <span className="font-label text-label-md font-semibold uppercase">06 // YOUR MOVE</span>
          <span className="font-label text-label-sm px-3 py-1 bg-surface text-primary">
            MMIT, LOHEGAON
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-end">
          <div className="lg:col-span-8">
            <h2 className="font-display text-display-lg-mobile md:text-display-xl leading-none tracking-tighter">
              JOIN
              <br />
              AISA<span className="bg-surface text-tertiary px-2 inline-block">.</span>
            </h2>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-gutter-md lg:pb-3">
            <p className="font-display text-headline-md leading-tight">
              Curious minds wanted. No gatekeeping.
            </p>
            <button
              type="button"
              onClick={onOpenJoin}
              className="group inline-flex items-center justify-between px-6 py-4 bg-surface text-on-surface font-label text-label-lg hover:bg-tertiary hover:text-on-tertiary transition-colors duration-state-change cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-surface"
            >
              <span>APPLY / CONNECT</span>
              <span
                className="material-symbols-outlined text-title-lg transition-transform duration-state-change group-hover:translate-x-1 group-hover:-translate-y-1"
                aria-hidden="true"
              >
                north_east
              </span>
            </button>
            <div className="flex flex-wrap items-center gap-gutter-md pt-2 font-label text-label-sm">
              <a href="mailto:aisa.mmit@placeholder.edu" className="underline hover:opacity-75">
                aisa.mmit@placeholder.edu
              </a>
              <span aria-hidden="true">•</span>
              <button
                type="button"
                onClick={() => onSocialClick('Instagram')}
                className="hover:underline cursor-pointer"
              >
                IG
              </button>
              <button
                type="button"
                onClick={() => onSocialClick('LinkedIn')}
                className="hover:underline cursor-pointer"
              >
                LI
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
