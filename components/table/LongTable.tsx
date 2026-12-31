'use client';

// The home page opening. One dinner table, sixty miles long, with a place set
// for each farm at its real distance from the kitchen. Scrolling walks along it.
import Link from 'next/link';
import { useCallback, useRef, useState, type CSSProperties } from 'react';
import { ButtonLink } from '@/components/ui/Button';
import { FARMERS, farmTown } from '@/data/farmers';
import { CONTACT, PHONE_HREF } from '@/data/restaurant';
import { Plate } from './produce';
import css from './table.module.css';
import { useProgress } from './useProgress';

const MILE = 92; // pixels of table per mile
const NEAR = 330; // where mile 0 starts
const MILES = 62;
const TRAVEL = 58 * MILE - NEAR + 60;
const PLACES = [...FARMERS]
  .sort((a, b) => a.distanceMiles - b.distanceMiles)
  .map((farm, i) => ({ farm, side: i % 2 ? 1 : -1 }));
const CANDLES = [3.5, 8, 13.5, 21, 27.5, 33, 40, 48.5, 60];

const at = (miles: number, x: number) => ({ '--x': `${x}px`, '--z': NEAR - miles * MILE }) as CSSProperties;

export default function LongTable() {
  const track = useRef<HTMLElement>(null);
  const [now, setNow] = useState(0);
  const onChange = useCallback((p: number) => {
    // The place about level with the front of the picture.
    const mile = (p * TRAVEL - NEAR + 200) / MILE;
    let best = 0;
    PLACES.forEach((place, i) => {
      if (Math.abs(place.farm.distanceMiles - mile) < Math.abs(PLACES[best].farm.distanceMiles - mile)) best = i;
    });
    setNow(best);
  }, []);
  useProgress(track, onChange);
  const { farm } = PLACES[now];

  // Far to near, so closer things are painted over farther ones.
  const standing = [
    ...PLACES.map((p) => ({ miles: p.farm.distanceMiles + 0.95, node: <Card key={p.farm.id} place={p} /> })),
    ...CANDLES.map((m) => ({ miles: m, node: <Candle key={m} miles={m} /> })),
  ].sort((a, b) => b.miles - a.miles);

  return (
    <section ref={track} aria-labelledby="hero-heading" className={css.track} style={{ '--travel': TRAVEL } as CSSProperties}>
      <div className={css.stage}>
        <div className={css.scene} aria-hidden="true">
          <div className={css.table} style={{ height: MILES * MILE, '--z': NEAR - MILES * MILE } as CSSProperties}>
            <div className={css.runner} />
            {PLACES.map(({ farm: f, side }) => (
              <div key={f.id} className={css.setting} data-side={side} style={{ top: (MILES - f.distanceMiles) * MILE }}>
                <Plate farmId={f.id} />
              </div>
            ))}
            {[10, 20, 30, 40, 50, 60].map((m) => (
              <span key={m} className={css.mile} style={{ top: (MILES - m) * MILE }}>{m} miles</span>
            ))}
          </div>
          {standing.map((s) => s.node)}
        </div>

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

function Card({ place: { farm, side } }: { place: (typeof PLACES)[number] }) {
  return (
    <div className={`${css.up} ${css.card}`} style={at(farm.distanceMiles + 0.95, side * 150)}>
      <b>{farm.distanceMiles} mi</b>
      <span>{farm.farm}</span>
    </div>
  );
}

function Candle({ miles }: { miles: number }) {
  return (
    <svg className={`${css.up} ${css.candle}`} style={at(miles, 0)} viewBox="0 0 60 170" width="60" height="170">
      <circle cx="30" cy="30" r="29" fill="#ffcf70" opacity="0.2" />
      <path d="M30 8C38 22 40 30 30 38C20 30 22 22 30 8Z" fill="#ffd98a" />
      <path d="M30 20C34 27 34 32 30 36C26 32 26 27 30 20Z" fill="#fff6dc" />
      <rect x="25" y="40" width="10" height="104" rx="2" fill="#f3ead3" />
      <rect x="31" y="40" width="4" height="104" fill="#d9ccab" />
      <path d="M14 168L22 142H38L46 168Z" fill="#b98a35" />
    </svg>
  );
}
