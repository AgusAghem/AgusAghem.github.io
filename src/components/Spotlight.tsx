import { useEffect, useRef } from 'react';
import { useTheme } from '../context/ThemeContext';

/**
 * Two-layer cursor spotlight:
 *  - Core layer tracks the pointer 1:1 for zero perceived lag.
 *  - Trail layer smoothly interpolates (lerp) behind the pointer, creating a
 *    subtle fading aura when moving quickly and settling when still.
 */
export function Spotlight() {
  const coreRef = useRef<HTMLDivElement>(null);
  const trailRef = useRef<HTMLDivElement>(null);
  const { theme } = useTheme();

  useEffect(() => {
    const core = coreRef.current;
    const trail = trailRef.current;
    if (!core || !trail) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let targetX = window.innerWidth * 0.35;
    let targetY = window.innerHeight * 0.35;
    let trailX = targetX;
    let trailY = targetY;
    let frame = 0;

    const applyVars = () => {
      core.style.setProperty('--spot-x', `${targetX}px`);
      core.style.setProperty('--spot-y', `${targetY}px`);
      trail.style.setProperty('--trail-x', `${trailX}px`);
      trail.style.setProperty('--trail-y', `${trailY}px`);
    };

    const tick = () => {
      if (reducedMotion) {
        trailX = targetX;
        trailY = targetY;
        applyVars();
        frame = 0;
        return;
      }

      const dx = targetX - trailX;
      const dy = targetY - trailY;
      trailX += dx * 0.12;
      trailY += dy * 0.12;
      applyVars();

      if (Math.abs(dx) > 0.35 || Math.abs(dy) > 0.35) {
        frame = window.requestAnimationFrame(tick);
      } else {
        trailX = targetX;
        trailY = targetY;
        applyVars();
        frame = 0;
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!frame) {
        frame = window.requestAnimationFrame(tick);
      }
    };

    applyVars();
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  const coreGradient =
    theme === 'dark'
      ? 'radial-gradient(520px at var(--spot-x, 35%) var(--spot-y, 35%), rgba(56, 189, 248, 0.09), transparent 70%)'
      : 'radial-gradient(520px at var(--spot-x, 35%) var(--spot-y, 35%), rgba(148, 163, 184, 0.12), transparent 70%)';

  const trailGradient =
    theme === 'dark'
      ? 'radial-gradient(720px at var(--trail-x, 35%) var(--trail-y, 35%), rgba(56, 189, 248, 0.055), transparent 75%)'
      : 'radial-gradient(720px at var(--trail-x, 35%) var(--trail-y, 35%), rgba(148, 163, 184, 0.07), transparent 75%)';

  return (
    <>
      <div
        id="spotlight-trail"
        ref={trailRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-30"
        style={{ background: trailGradient }}
      />
      <div
        id="spotlight-core"
        ref={coreRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-30"
        style={{ background: coreGradient }}
      />
    </>
  );
}
