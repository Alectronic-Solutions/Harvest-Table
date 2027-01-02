// One job: four mains with their farm and price, set out like a menu.
import Image from 'next/image';
import Link from 'next/link';
import { MENU, DIETARY_LABELS, type MenuItem } from '@/data/menu';
import { ButtonLink } from '@/components/ui/Button';
import { asset } from '@/lib/basePath';
import css from './alive.module.css';

// The first four mains that have a dish photo.
const ITEMS = (MENU.find((s) => s.id === 'mains')?.items ?? [])
  .filter((item): item is MenuItem & { image: string } => Boolean(item.image))
  .slice(0, 4);

export default function MenuPreview() {
  return (
    <section aria-labelledby="menu-preview-heading" className="bg-linen py-16 md:py-28">
      <div className="mx-auto max-w-content px-5 md:px-8">
        <h2 id="menu-preview-heading" className="max-w-3xl font-display text-5xl font-semibold leading-none text-forest md:text-7xl">Tonight, and how far it came</h2>
        <p className="mt-5 max-w-md font-sans text-base leading-relaxed text-fog-dark md:text-lg">Nothing on the plate drives more than 60 miles. The line under each dish is the road it took.</p>
        <ul className="mt-10 md:mt-16">
          {ITEMS.map((item) => (
            <li key={item.name} className="border-t border-forest/40 last:border-b">
              <Link href="/menu#mains" className="group grid grid-cols-[6.5rem_1fr] gap-x-5 py-6 md:grid-cols-[14rem_1fr_9rem] md:items-center md:gap-x-10">
                <span className={`${css.plate} relative block aspect-square overflow-hidden rounded-full`}>
                  <Image src={asset(item.image)} alt="" fill className="object-cover" sizes="(min-width: 768px) 224px, 104px" />
                </span>
                <span className="block">
                  <span className="flex items-baseline justify-between gap-4">
                    <span className="font-display text-2xl font-semibold leading-tight text-forest group-hover:underline group-hover:underline-offset-4 md:text-4xl">{item.name}</span>
                    <span className="font-display text-2xl font-semibold text-ember md:hidden">{item.price}</span>
                  </span>
                  <span className="mt-2 block max-w-xl font-sans text-base leading-relaxed text-fog-dark">{item.description}</span>
                  {item.dietaryFlags?.length ? <span className="mt-1 block font-sans text-base text-fog-dark">{item.dietaryFlags.map((f) => DIETARY_LABELS[f]).join(', ')}</span> : null}
                  <span className="mt-4 block max-w-xl font-sans text-base font-medium text-forest">
                    <span className="flex flex-wrap items-baseline justify-between gap-x-4">
                      <span>{item.farmSource}, {item.farmLocation}</span>
                      <span>{item.farm.distanceMiles} miles</span>
                    </span>
                    <span className={`${css.road} mt-1`} style={{ '--miles': item.farm.distanceMiles } as React.CSSProperties} aria-hidden="true"><i /><b /></span>
                  </span>
                </span>
                <span className="hidden text-right font-display text-4xl font-semibold text-ember md:block">{item.price}</span>
              </Link>
            </li>
          ))}
        </ul>
        <ButtonLink href="/menu" variant="outline" className="mt-10">See the whole menu</ButtonLink>
      </div>
    </section>
  );
}
