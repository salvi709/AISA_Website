export function ManifestoSection() {
  return (
    <section
      id="manifesto"
      className="py-section-sm md:py-section-lg bg-surface border-b border-outline overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 flex flex-col gap-gutter-lg">
        <div className="flex flex-wrap items-center justify-between gap-gutter-sm mb-4">
          <span className="font-label text-label-md text-primary uppercase">
            04 // AISA MANIFESTO
          </span>
          <span className="font-label text-label-sm text-on-surface-variant">WHAT WE BELIEVE</span>
        </div>

        <div className="relative flex flex-col gap-gutter-sm md:gap-0 select-none">
          <p className="font-display text-display-md-mobile md:text-display-xl text-on-surface leading-none tracking-tighter">
            THINK <span className="text-primary">DIFFERENT.</span>
          </p>

          <p className="font-display text-headline-lg-mobile md:text-display-lg text-on-surface leading-none md:self-end md:-mt-3 z-10">
            <span className="bg-secondary text-on-secondary px-3 py-1 inline-block">QUESTION</span>{' '}
            EVERYTHING.
          </p>

          <p className="font-display text-display-md-mobile md:text-display-lg text-tertiary leading-none md:ml-16 md:-mt-2 z-20">
            CREATE THE UNEXPECTED.
          </p>

          <div className="flex flex-wrap items-center justify-between gap-gutter-md md:mt-4">
            <p className="font-display text-display-lg-mobile md:text-display-xl text-primary leading-none tracking-tighter">
              SHAPE WHAT&apos;S NEXT<span className="text-on-surface">.</span>
            </p>
            <span className="px-3 py-1.5 border border-outline bg-surface-container font-label text-label-sm text-on-surface-variant rotate-2">
              NO PERMISSION NEEDED
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
