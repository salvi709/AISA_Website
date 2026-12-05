import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useState, type FormEvent } from 'react';
import { EXPLORE_TRACKS } from '../data/aisaData';

interface JoinModalProps {
  isOpen: boolean;
  initialTrack?: string;
  onClose: () => void;
}

const MODAL_EASE = [0.16, 1, 0.3, 1] as const;

export function JoinModal({ isOpen, initialTrack, onClose }: JoinModalProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [yearDept, setYearDept] = useState('SE — AI & DS');
  const [track, setTrack] = useState(initialTrack || EXPLORE_TRACKS[0].title);
  const [pitch, setPitch] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (initialTrack) {
      setTrack(initialTrack);
    }
  }, [initialTrack]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();
    if (!trimmedName) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!pitch.trim()) {
      setError('Tell us briefly what you want to build or explore.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setFullName('');
    setEmail('');
    setPitch('');
    setError('');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 bg-surface/85 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={handleResetAndClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="join-modal-title"
        >
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.26, ease: MODAL_EASE }}
            className="w-full max-w-lg bg-surface-container border border-outline p-6 md:p-8 flex flex-col gap-gutter-md"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-outline-variant pb-4">
              <span className="font-label text-label-sm text-primary uppercase">
                AISA // MMIT LOHEGAON
              </span>
              <motion.button
                type="button"
                whileTap={{ scale: 0.92 }}
                onClick={handleResetAndClose}
                aria-label="Close application modal"
                className="w-9 h-9 border border-outline bg-surface text-on-surface hover:border-primary hover:text-primary inline-flex items-center justify-center cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md">close</span>
              </motion.button>
            </div>

            {submitted ? (
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                className="flex flex-col gap-gutter-md py-2"
              >
                <span className="self-start px-2.5 py-1 bg-primary text-on-primary font-label text-label-sm font-semibold">
                  SIGNAL RECEIVED
                </span>
                <h3
                  id="join-modal-title"
                  className="font-display text-headline-lg-mobile md:text-headline-lg text-on-surface leading-tight"
                >
                  Welcome to the lab, {fullName}.
                </h3>
                <p className="font-body text-body-md text-on-surface-variant">
                  Your interest for <span className="text-on-surface font-medium">{track}</span> (
                  {yearDept}) is logged. We&apos;ll reach out to{' '}
                  <span className="text-primary font-label">{email}</span> with upcoming MMIT lab
                  session timings.
                </p>
                <div className="pt-2 flex justify-end">
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.96 }}
                    onClick={handleResetAndClose}
                    className="px-5 py-3 bg-primary text-on-primary font-label text-label-md font-semibold hover:bg-tertiary transition-colors cursor-pointer"
                  >
                    DONE
                  </motion.button>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-gutter-md">
                <div>
                  <h3
                    id="join-modal-title"
                    className="font-display text-headline-lg-mobile md:text-headline-lg text-on-surface leading-tight"
                  >
                    JOIN AISA.
                  </h3>
                  <p className="font-body text-body-sm text-on-surface-variant mt-1">
                    Curious minds wanted. No gatekeeping—drop your details to join a lab squad.
                  </p>
                </div>

                {error && (
                  <div
                    role="alert"
                    className="px-3 py-2 bg-surface border border-tertiary text-tertiary font-label text-label-sm"
                  >
                    {error}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-label-sm text-on-surface-variant uppercase">
                      FULL NAME
                    </span>
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Aarav Kulkarni"
                      className="px-3 py-2.5 bg-surface border border-outline text-on-surface font-body text-body-sm focus:outline-none focus:border-primary"
                    />
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-label-sm text-on-surface-variant uppercase">
                      EMAIL
                    </span>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@mmit.edu.in"
                      className="px-3 py-2.5 bg-surface border border-outline text-on-surface font-body text-body-sm focus:outline-none focus:border-primary"
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-label-sm text-on-surface-variant uppercase">
                      YEAR &amp; BRANCH
                    </span>
                    <select
                      value={yearDept}
                      onChange={(e) => setYearDept(e.target.value)}
                      className="px-3 py-2.5 bg-surface border border-outline text-on-surface font-body text-body-sm focus:outline-none focus:border-primary"
                    >
                      <option>FE — Engineering</option>
                      <option>SE — AI &amp; DS</option>
                      <option>TE — AI &amp; DS</option>
                      <option>BE — AI &amp; DS</option>
                      <option>Other Department</option>
                    </select>
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-label-sm text-on-surface-variant uppercase">
                      RABBIT HOLE TRACK
                    </span>
                    <select
                      value={track}
                      onChange={(e) => setTrack(e.target.value)}
                      className="px-3 py-2.5 bg-surface border border-outline text-on-surface font-body text-body-sm focus:outline-none focus:border-primary"
                    >
                      {EXPLORE_TRACKS.map((t) => (
                        <option key={t.id} value={t.title}>
                          {t.title}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-sm text-on-surface-variant uppercase">
                    WHAT DO YOU WANT TO BUILD OR EXPLORE?
                  </span>
                  <textarea
                    rows={3}
                    value={pitch}
                    onChange={(e) => setPitch(e.target.value)}
                    placeholder="A multi-agent study buddy, an edge vision model, or just learning PyTorch from scratch..."
                    className="px-3 py-2.5 bg-surface border border-outline text-on-surface font-body text-body-sm focus:outline-none focus:border-primary resize-none"
                  />
                </label>

                <div className="flex items-center justify-end gap-gutter-sm pt-2">
                  <button
                    type="button"
                    onClick={handleResetAndClose}
                    className="px-4 py-2.5 border border-outline bg-surface text-on-surface-variant hover:text-on-surface font-label text-label-md cursor-pointer"
                  >
                    CANCEL
                  </button>
                  <motion.button
                    type="submit"
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.96 }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-on-primary font-label text-label-md font-semibold hover:bg-tertiary transition-colors cursor-pointer"
                  >
                    <span>SUBMIT SIGNAL</span>
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      north_east
                    </span>
                  </motion.button>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
