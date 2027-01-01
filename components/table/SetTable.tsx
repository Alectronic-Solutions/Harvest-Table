'use client';

// The top of every inside page: a photo that belongs to it. The camera moves in a
// little as you scroll. On the reservations page the table follows the party size.
import { useCallback, useEffect, useRef, type ReactNode } from 'react';
import type { Path } from '@/lib/photo-gl';
import { PhotoScene, type PhotoHandle } from './PhotoScene';
import css from './table.module.css';
import { useProgress } from './useProgress';

/** Where each page's photo sits in public/photos/set. "party" has three: two people, four, and a long table. */
const PHOTO = { menu: 0, events: 1, about: 2, contact: 3, farmers: 4, party: 5 };
const lean: Path = (_, p) => ({ z: 0.3 * p, zoom: 1.02 + 0.08 * p });

export default function SetTable({ title, children, scene }: {
  title: string;
  children?: ReactNode;
  /** "party" follows the party size picked in the form below. */
  scene: keyof typeof PHOTO;
}) {
  const box = useRef<HTMLElement>(null);
  const picture = useRef<PhotoHandle>(null);
  const shown = useRef(0);
  const party = scene === 'party';
  const onChange = useCallback((p: number) => { picture.current?.to(shown.current, p); }, []);
  useProgress(box, onChange);
  useEffect(() => {
    if (!party) return;
    const onPick = (e: Event) => {
      const el = e.target as HTMLSelectElement;
      if (el.name !== 'party_size') return;
      const guests = parseInt(el.value, 10) || 2;
      shown.current = guests < 3 ? 0 : guests < 6 ? 1 : 2;
      picture.current?.to(shown.current);
    };
    document.addEventListener('change', onPick);
    return () => document.removeEventListener('change', onPick);
  }, [party]);

  return (
    <section ref={box} className={`${css.top} print:bg-white`}>
      <div className="relative z-10 mx-auto w-full max-w-content px-5 pb-6 pt-10 md:px-8 md:py-20">
        <div className="md:max-w-[52%]">
          <h1 className="font-display text-5xl font-semibold leading-[1] text-linen text-balance md:text-7xl print:text-forest">{title}</h1>
          {children ? <div className="mt-5 max-w-md font-sans text-base leading-relaxed text-linen/90 md:text-lg print:text-ink">{children}</div> : null}
        </div>
      </div>
      <PhotoScene handle={picture} dir="set" from={PHOTO[scene]} count={party ? 3 : 1} width={1300} height={1000} path={lean} phone="(max-width: 767px)" className={`${css.corner} print:hidden`} />
    </section>
  );
}
