'use client';

// The top of every inside page: a corner of the table with that page's food on
// it. The view drops from overhead as you scroll. On the reservations page it is
// a round table with a place set for each guest. Pictures: public/scenes/set.
import { useCallback, useEffect, useRef, type ReactNode } from 'react';
import { SceneFrames, type SceneHandle } from './SceneFrames';
import css from './table.module.css';
import { useProgress } from './useProgress';

const SHOTS = 10;
const MOST_GUESTS = 9;

export default function SetTable({ title, children, scene }: {
  title: string;
  children?: ReactNode;
  /** "party" follows the party size picked in the form below. */
  scene: 'menu' | 'events' | 'about' | 'contact' | 'farmers' | 'party';
}) {
  const box = useRef<HTMLElement>(null);
  const picture = useRef<SceneHandle>(null);
  const party = scene === 'party';
  const onChange = useCallback((p: number) => { if (!party) picture.current?.to(p * (SHOTS - 1)); }, [party]);
  useProgress(box, onChange);
  useEffect(() => {
    if (!party) return;
    const onPick = (e: Event) => {
      const el = e.target as HTMLSelectElement;
      if (el.name !== 'party_size') return;
      const guests = Math.min(MOST_GUESTS, parseInt(el.value, 10) || 4);
      picture.current?.swap(guests - 1, 0, MOST_GUESTS - 1);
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
      <SceneFrames key={scene} handle={picture} dir={`set/${scene}`} count={party ? MOST_GUESTS : SHOTS} first={party ? 3 : 0} phoneStep={1} width={960} height={864} className={`${css.corner} print:hidden`} />
    </section>
  );
}
