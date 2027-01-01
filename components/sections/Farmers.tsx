// One job: introduce one farmer properly, then point to the rest.
import Image from 'next/image';
import Link from 'next/link';
import { asset } from '@/lib/basePath';
import css from './alive.module.css';
import { FEATURED_FARMERS, FARMERS } from '@/data/farmers';

const [lead, ...others] = FEATURED_FARMERS;

export default function Farmers() {
  return (
    <section aria-labelledby="farmers-heading" className="bg-paper py-16 md:py-28">
      <div className="mx-auto grid max-w-content gap-10 px-5 md:grid-cols-[1fr_1.1fr] md:gap-20 md:px-8">
        <div className={`${css.frame} relative aspect-[4/5]`}>
          <Image src={asset(lead.image ?? '')} alt={`${lead.name} of ${lead.farm}`} fill className="object-cover object-top" sizes="(min-width: 768px) 45vw, 100vw" />
        </div>
        <div className="flex flex-col justify-center">
          <h2 id="farmers-heading" className="font-display text-5xl font-semibold leading-none text-forest md:text-7xl">Tom was our first phone call</h2>
          <p className="mt-6 max-w-lg font-sans text-base leading-relaxed text-ink md:text-lg">{lead.story}</p>
          <ul className="mt-10">
            {others.map((f) => (
              <li key={f.id} className="py-3">
                <Link href={`/farmers/#${f.id}`} className="flex items-baseline justify-between gap-6 text-forest hover:underline hover:underline-offset-4">
                  <span className="font-display text-2xl font-semibold leading-tight">{f.farm}</span>
                  <span className="whitespace-nowrap font-sans text-base">{f.distanceMiles} miles</span>
                </Link>
                <span className={css.road} style={{ '--miles': f.distanceMiles } as React.CSSProperties} aria-hidden="true"><i /><b /></span>
              </li>
            ))}
          </ul>
          <Link href="/farmers" className="mt-4 inline-flex min-h-12 items-center self-start font-sans text-base font-semibold text-ember underline underline-offset-4">Meet all {FARMERS.length} farms and makers</Link>
        </div>
      </div>
    </section>
  );
}
