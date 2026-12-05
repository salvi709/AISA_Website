export function AboutSection() {
  return (
    <section
      id="about"
      className="py-section-sm md:py-section-lg bg-surface-container border-b border-outline"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
          {/* Left Oversized Editorial Statement */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-gutter-lg p-6 md:p-10 bg-surface border border-outline">
            <div className="flex items-center justify-between">
              <span className="font-label text-label-md text-secondary uppercase">
                01 // ABOUT AISA
              </span>
              <span className="font-label text-label-sm text-on-surface-variant">
                MMIT, LOHEGAON
              </span>
            </div>
            <h2 className="font-display text-display-md-mobile md:text-display-lg text-on-surface leading-none">
              NOT A CLUB.
              <br />
              AN <span className="text-primary">OPEN</span> AI
              <br />
              PLAYGROUND.
            </h2>
            <p className="font-body text-body-lg text-on-surface-variant max-w-md">
              Built by AI &amp; DS students who prefer shipping experiments over sitting through
              slides.
            </p>
          </div>

          {/* Right Stacked Asymmetric Visual Story Blocks (Mission + Vision) */}
          <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
            {/* Mission Block in Acid Lime */}
            <div className="tilt-card flex-1 p-6 md:p-8 bg-primary text-on-primary diag-stripes flex flex-col justify-between gap-gutter-md">
              <div className="flex items-center justify-between">
                <span className="font-label text-label-sm uppercase font-semibold">MISSION</span>
                <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                  bolt
                </span>
              </div>
              <p className="font-display text-headline-md leading-tight">
                Turn classroom curiosity into working prototypes.
              </p>
            </div>

            {/* Vision + Culture Split */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg">
              <div className="tilt-card p-6 bg-secondary text-on-secondary flex flex-col justify-between gap-gutter-md">
                <span className="font-label text-label-sm uppercase font-semibold">VISION</span>
                <p className="font-display text-title-lg leading-snug">
                  Fearless student research culture.
                </p>
              </div>
              <div className="tilt-card p-6 bg-surface border border-outline flex flex-col justify-between gap-gutter-md">
                <span className="font-label text-label-sm text-tertiary uppercase">SINCE</span>
                <span className="font-display text-display-md-mobile md:text-display-md text-on-surface tabular-nums">
                  2022
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
