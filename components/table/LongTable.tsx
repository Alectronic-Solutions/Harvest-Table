'use client';

// The home page opening. One dinner table, sixty miles long, with a place set
// for each farm at its real distance from the kitchen. Scrolling walks along it,
// one rendered picture per step (public/scenes/table).
import Link from 'next/link';
import { useCallback, useRef, useState } from 'react';
import { ButtonLink } from '@/components/ui/Button';
import { FARMERS, farmTown } from '@/data/farmers';
import { CONTACT, PHONE_HREF } from '@/data/restaurant';
import { SceneFrames, type SceneHandle } from './SceneFrames';
import css from './table.module.css';
import { useProgress } from './useProgress';

const SHOTS = 49;
/** The camera's place on the table for a scroll position, in miles from the kitchen. */
const mileAt = (p: number) => (4.1 + p * 49.4) / 0.92;
const PLACES = [...FARMERS].sort((a, b) => a.distanceMiles - b.distanceMiles);

export default function LongTable() {
  const track = useRef<HTMLElement>(null);
  const scene = useRef<SceneHandle>(null);
  const [now, setNow] = useState(0);
  const onChange = useCallback((p: number) => {
    scene.current?.to(p * (SHOTS - 1));
    const mile = mileAt(p);
    let best = 0;
    PLACES.forEach((place, i) => {
      if (Math.abs(place.distanceMiles - mile) < Math.abs(PLACES[best].distanceMiles - mile)) best = i;
    });
    setNow(best);
  }, []);
  useProgress(track, onChange);
  const farm = PLACES[now];

  return (
    <section ref={track} aria-labelledby="hero-heading" className={css.track}>
      <div className={css.stage}>
        <SceneFrames handle={scene} dir="table" count={SHOTS} width={1120} height={960} className={css.scene} />

        <div className={css.words}>
          <h1 id="hero-heading" className="font-display text-[3.1rem] font-semibold leading-[0.95] text-linen sm:text-7xl lg:text-[5.75rem]">
            Our table is sixty miles long
          </h1>
          <p className="mt-5 max-w-md font-sans text-base leading-relaxed text-linen/90 md:text-lg">
            Dinner in downtown Lodi. Nothing on your plate comes from farther than that, and the menu names the farm.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <ButtonLink href="/reservations" tone="dark">Reserve a table</ButtonLink>
            <ButtonLink href="/menu" variant="outline" tone="dark" className="max-sm:hidden">See the menu</ButtonLink>
          </div>
          <p className="mt-5 hidden font-sans text-base text-linen/90 lg:block">
            Dinner Tuesday to Saturday, brunch Sunday.<br />
            {CONTACT.address}, {CONTACT.locality}, <a href={PHONE_HREF} className="underline underline-offset-4">{CONTACT.phone}</a>
          </p>
        </div>

        <div className={css.now}>
          <p className="font-display text-4xl font-semibold leading-none tabular-nums md:text-6xl">
            {farm.distanceMiles}<span className="ml-1 font-sans text-sm font-medium md:text-base">miles</span>
          </p>
          <div>
            <p className="font-sans text-sm font-semibold leading-snug md:text-base">{farm.farm}, {farmTown(farm)}</p>
            <p className="font-sans text-sm leading-snug md:text-base">{farm.grows.slice(0, 3).join(', ')}</p>
            <Link href="/farmers" className="mt-1 hidden font-sans text-sm font-semibold text-ember underline underline-offset-4 md:inline-block">All {FARMERS.length} farms</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
