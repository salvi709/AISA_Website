import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { CuriosityLabSection } from './components/CuriosityLabSection';
import { ExploreSection } from './components/ExploreSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { JoinModal } from './components/JoinModal';
import { JoinSection } from './components/JoinSection';
import { ManifestoSection } from './components/ManifestoSection';
import { Navbar } from './components/Navbar';
import { TeamSection } from './components/TeamSection';

export default function App() {
  const [joinOpen, setJoinOpen] = useState(false);
  const [selectedTrack, setSelectedTrack] = useState<string | undefined>(undefined);
  const [socialNotice, setSocialNotice] = useState<string | null>(null);

  const openJoinModal = (trackTitle?: string) => {
    setSelectedTrack(trackTitle);
    setJoinOpen(true);
  };

  const handleSocialClick = (channel: 'Instagram' | 'LinkedIn') => {
    const handle =
      channel === 'Instagram' ? '@aisa.mmit (Instagram)' : 'AISA — MMIT Lohegaon (LinkedIn)';
    setSocialNotice(`Official channel: ${handle} · Reach out via aisa.mmit@placeholder.edu`);
    window.setTimeout(() => {
      setSocialNotice((prev) => (prev?.includes(channel) ? null : prev));
    }, 4500);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-surface text-on-surface font-body">
        <Navbar onOpenJoin={() => openJoinModal()} />

        <main>
          <HeroSection />
          <AboutSection />
          <ExploreSection onSelectTrackToJoin={(trackTitle) => openJoinModal(trackTitle)} />
          <TeamSection />
          <ManifestoSection />
          <CuriosityLabSection />
          <JoinSection
            onOpenJoin={() => openJoinModal()}
            onSocialClick={handleSocialClick}
          />
        </main>

        <Footer onSocialClick={handleSocialClick} />

        <JoinModal
          isOpen={joinOpen}
          initialTrack={selectedTrack}
          onClose={() => setJoinOpen(false)}
        />

        <AnimatePresence>
          {socialNotice && (
            <motion.div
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
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
