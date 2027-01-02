'use client';

// Writes scroll progress (0 to 1) to the CSS variable --p. Reduced motion never
// touches it, so the stylesheet's own value stands.
import { useEffect, type RefObject } from 'react';

export function useProgress(box: RefObject<HTMLElement | null>, onChange?: (p: number) => void) {
  useEffect(() => {
    const el = box.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      const room = r.height - window.innerHeight;
      // Taller than the screen: how far it has been scrolled through while pinned.
      // Otherwise: how far it has moved off the top.
      const p = room > window.innerHeight * 0.4 ? -r.top / room : window.scrollY / Math.max(1, r.height * 0.8);
      const value = Math.min(1, Math.max(0, p));
      el.style.setProperty('--p', value.toFixed(4));
      onChange?.(value);
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    return () => {
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
      cancelAnimationFrame(frame);
    };
  }, [box, onChange]);
}
