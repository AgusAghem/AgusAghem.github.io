import { useEffect, useRef } from 'react';
import { useTheme } from '../context/ThemeContext';

/**
 * Subtle cursor-following radial spotlight inspired by Brittany Chiang's portfolio.
 * Uses direct DOM CSS variables inside requestAnimationFrame to avoid React re-renders.
 */
export function Spotlight() {
  const ref = useRef<HTMLDivElement>(null);
  const { theme } = useTheme();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let frame = 0;
    let x = window.innerWidth * 0.35;
    let y = window.innerHeight * 0.25;

    const update = () => {
      el.style.setProperty('--spot-x', `${x}px`);
      el.style.setProperty('--spot-y', `${y}px`);
      frame = 0;
    };

    const onPointerMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (!frame) {
        frame = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  const gradient =
    theme === 'dark'
      ? 'radial-gradient(600px at var(--spot-x, 35%) var(--spot-y, 35%), rgba(56, 189, 248, 0.11), transparent 70%)'
      : 'radial-gradient(600px at var(--spot-x, 35%) var(--spot-y, 35%), rgba(180, 175, 168, 0.36), rgba(214, 211, 209, 0.14) 45%, transparent 68%)';

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 transition-opacity duration-300"
      style={{ background: gradient }}
    />
  );
}
