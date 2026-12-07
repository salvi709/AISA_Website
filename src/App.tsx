import { AnimatePresence, LazyMotion, MotionConfig, domAnimation, m } from 'motion/react';
import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';

const ExploreSection = lazy(() =>
  import('./components/ExploreSection').then((mod) => ({ default: mod.ExploreSection })),
);
const TeamSection = lazy(() =>
  import('./components/TeamSection').then((mod) => ({ default: mod.TeamSection })),
);
const ManifestoSection = lazy(() =>
  import('./components/ManifestoSection').then((mod) => ({ default: mod.ManifestoSection })),
);
const CuriosityLabSection = lazy(() =>
  import('./components/CuriosityLabSection').then((mod) => ({ default: mod.CuriosityLabSection })),
);
const JoinSection = lazy(() =>
  import('./components/JoinSection').then((mod) => ({ default: mod.JoinSection })),
);
const Footer = lazy(() =>
  import('./components/Footer').then((mod) => ({ default: mod.Footer })),
);
const JoinModal = lazy(() =>
  import('./components/JoinModal').then((mod) => ({ default: mod.JoinModal })),
);

function SectionFallback({ minHeight = 'min-h-[420px]' }: { minHeight?: string }) {
  return <div aria-hidden="true" className={`${minHeight} bg-surface border-b border-outline`} />;
}

export default function App() {
  const [joinOpen, setJoinOpen] = useState(false);
  const [hasOpenedJoin, setHasOpenedJoin] = useState(false);
  const [selectedTrack, setSelectedTrack] = useState<string | undefined>(undefined);
  const [socialNotice, setSocialNotice] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const openJoinModal = useCallback((trackTitle?: string) => {
    setSelectedTrack(trackTitle);
    setHasOpenedJoin(true);
    setJoinOpen(true);
  }, []);

  const closeJoinModal = useCallback(() => {
    setJoinOpen(false);
  }, []);

  const handleSocialClick = useCallback((channel: 'Instagram' | 'LinkedIn') => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    const handle =
      channel === 'Instagram' ? '@aisa.mmit (Instagram)' : 'AISA — MMIT Lohegaon (LinkedIn)';
    setSocialNotice(`Official channel: ${handle} · Reach out via aisa.mmit@placeholder.edu`);
    toastTimerRef.current = window.setTimeout(() => {
      setSocialNotice(null);
      toastTimerRef.current = null;
    }, 4500);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <div className="min-h-screen bg-surface text-on-surface font-body">
          <Navbar onOpenJoin={() => openJoinModal()} />

          <main>
            <HeroSection />
            <AboutSection />

            <Suspense fallback={<SectionFallback minHeight="min-h-[680px]" />}>
              <ExploreSection onSelectTrackToJoin={openJoinModal} />
            </Suspense>

            <Suspense fallback={<SectionFallback minHeight="min-h-[640px]" />}>
              <TeamSection />
            </Suspense>

            <Suspense fallback={<SectionFallback minHeight="min-h-[460px]" />}>
              <ManifestoSection />
            </Suspense>

            <Suspense fallback={<SectionFallback minHeight="min-h-[520px]" />}>
              <CuriosityLabSection />
            </Suspense>

            <Suspense fallback={<SectionFallback minHeight="min-h-[360px]" />}>
              <JoinSection
                onOpenJoin={() => openJoinModal()}
                onSocialClick={handleSocialClick}
              />
            </Suspense>
          </main>

          <Suspense fallback={<div aria-hidden="true" className="min-h-[320px] bg-surface" />}>
            <Footer onSocialClick={handleSocialClick} />
          </Suspense>

          {hasOpenedJoin && (
            <Suspense fallback={null}>
              <JoinModal
                isOpen={joinOpen}
                initialTrack={selectedTrack}
                onClose={closeJoinModal}
              />
            </Suspense>
          )}

          <AnimatePresence>
            {socialNotice && (
              <m.div
                role="status"
                initial={{ opacity: 0, y: 16, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 12, scale: 0.96 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="fixed bottom-5 right-5 z-50 max-w-sm bg-surface-container border border-primary px-4 py-3 flex items-center justify-between gap-4"
              >
                <span className="font-label text-label-sm text-on-surface">{socialNotice}</span>
                <button
                  type="button"
                  onClick={() => setSocialNotice(null)}
                  aria-label="Dismiss notification"
                  className="text-primary hover:text-tertiary font-label text-label-sm cursor-pointer shrink-0"
                >
                  CLOSE
                </button>
              </m.div>
            )}
          </AnimatePresence>
        </div>
      </MotionConfig>
    </LazyMotion>
  );
}
