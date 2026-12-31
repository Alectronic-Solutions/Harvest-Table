'use client';

// The top of every inside page: a corner of the table, seen from above. It tips
// away as you scroll. On the reservations page it sets a place for each guest.
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Plate } from './produce';
import css from './table.module.css';
import { useProgress } from './useProgress';

export default function SetTable({ title, children, plates = [], party = false }: {
  title: string;
  children?: ReactNode;
  /** Farm ids. The first is the big plate in the middle. */
  plates?: string[];
  /** Follow the party size picked in the form below. */
  party?: boolean;
}) {
  const box = useRef<HTMLElement>(null);
  useProgress(box);
  const [guests, setGuests] = useState(party ? 4 : 0);
  useEffect(() => {
    if (!party) return;
    const onChange = (e: Event) => {
      const el = e.target as HTMLSelectElement;
      if (el.name === 'party_size') setGuests(Math.min(9, parseInt(el.value, 10) || 4));
    };
    document.addEventListener('change', onChange);
    return () => document.removeEventListener('change', onChange);
  }, [party]);

  return (
    <section ref={box} className={`${css.top} print:bg-white`}>
      <div className="relative z-10 mx-auto w-full max-w-content px-5 pb-6 pt-10 md:px-8 md:py-20">
        <div className="md:max-w-[52%]">
          <h1 className="font-display text-5xl font-semibold leading-[1] text-linen text-balance md:text-7xl print:text-forest">{title}</h1>
          {children ? <div className="mt-5 max-w-md font-sans text-base leading-relaxed text-linen/90 md:text-lg print:text-ink">{children}</div> : null}
        </div>
      </div>
      <div className={`${css.corner} print:hidden`} aria-hidden="true">
        {party ? (
          <div className={css.round}>
            {Array.from({ length: guests }, (_, i) => (
              <div key={i} className={css.seat} style={{ transform: `rotate(${(i * 360) / guests}deg) translateY(-168px)` }}><Plate /></div>
            ))}
            <div className={css.middle}><Plate farmId="blueheron" /></div>
          </div>
        ) : (
          <div className={css.square}>
            <div className={css.cloth} />
            {plates.map((id, i) => <div key={id} className={css[`p${i}`]}><Plate farmId={id} /></div>)}
            <svg className={css.cutlery} viewBox="0 0 60 220"><g fill="none" stroke="#d8d3c6" strokeWidth="5" strokeLinecap="round"><path d="M14 210V90M6 20V58C6 74 22 74 22 58V20M14 20V90" /><path d="M46 210V96" /></g><path d="M46 10C58 34 58 78 46 100Z" fill="#d8d3c6" /></svg>
          </div>
        )}
      </div>
    </section>
  );
}
