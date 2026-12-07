import {
  m,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'motion/react';
import { useEffect, useRef, useState, type KeyboardEvent, type MouseEvent, type ReactNode } from 'react';

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  spotlightColor?: string;
  maxTilt?: number;
  onClick?: () => void;
  onKeyDown?: (e: KeyboardEvent<HTMLElement>) => void;
  tabIndex?: number;
  role?: string;
  ariaLabel?: string;
}

export function TiltCard({
  children,
  className = '',
  spotlightColor = 'rgba(255, 255, 255, 0.09)',
  maxTilt = 5,
  onClick,
  onKeyDown,
  tabIndex,
  role,
  ariaLabel,
}: TiltCardProps) {
  const prefersReduced = useReducedMotion();
  const [finePointer, setFinePointer] = useState(false);
  const rectRef = useRef<DOMRect | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    setFinePointer(mq.matches);
    const handler = (e: MediaQueryListEvent) => setFinePointer(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  const interactiveTilt = finePointer && !prefersReduced;

  const spotX = useMotionValue(50);
  const spotY = useMotionValue(50);
  const spotOpacity = useMotionValue(0);
  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);

  const rotateX = useSpring(rawRotateX, { stiffness: 260, damping: 22 });
  const rotateY = useSpring(rawRotateY, { stiffness: 260, damping: 22 });
  const smoothOpacity = useSpring(spotOpacity, { stiffness: 300, damping: 26 });

  const background = useMotionTemplate`radial-gradient(360px circle at ${spotX}% ${spotY}%, ${spotlightColor}, transparent 70%)`;

  const handleMouseEnter = (e: MouseEvent<HTMLElement>) => {
    if (!interactiveTilt) return;
    rectRef.current = e.currentTarget.getBoundingClientRect();
  };

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (!interactiveTilt) return;
    const rect = rectRef.current ?? e.currentTarget.getBoundingClientRect();
    rectRef.current = rect;
    if (!rect.width || !rect.height) return;
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    spotX.set(px * 100);
    spotY.set(py * 100);
    spotOpacity.set(1);
    rawRotateX.set((0.5 - py) * maxTilt * 2);
    rawRotateY.set((px - 0.5) * maxTilt * 2);
  };

  const handleMouseLeave = () => {
    rectRef.current = null;
    if (!interactiveTilt) return;
    spotOpacity.set(0);
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  return (
    <m.article
      onClick={onClick}
      onKeyDown={onKeyDown}
      tabIndex={tabIndex}
      role={role}
      aria-label={ariaLabel}
      onMouseEnter={interactiveTilt ? handleMouseEnter : undefined}
      onMouseMove={interactiveTilt ? handleMouseMove : undefined}
      onMouseLeave={interactiveTilt ? handleMouseLeave : undefined}
      style={
        interactiveTilt
          ? {
              transformPerspective: 900,
              rotateX,
              rotateY,
            }
          : undefined
      }
      whileTap={onClick && !prefersReduced ? { scale: 0.985 } : undefined}
      className={`relative hover:will-change-transform ${className}`}
    >
      {interactiveTilt && (
        <m.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
          style={{ background, opacity: smoothOpacity }}
        />
      )}
      <div className="relative z-10 h-full flex flex-col justify-between">{children}</div>
    </m.article>
  );
}
