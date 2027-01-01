'use client';

// One job: render a single menu section (Starters, Mains, etc.): a banner
// photo, the section heading, and its item rows. Each row reveals on scroll
// and links its farm to that farm's profile. Desktop uses a 12-column grid;
// mobile stacks content vertically.

import Image from 'next/image';
import Link from 'next/link';
import { asset } from '@/lib/basePath';
import {
  DIETARY_LABELS,
  type MenuSection as MenuSectionType,
  type MenuItem,
} from '@/data/menu';

// "Vegan, gluten-free, only this season"
function tags(item: MenuItem) {
  const words = (item.dietaryFlags ?? []).map((f) => DIETARY_LABELS[f].toLowerCase());
  if (item.seasonal) words.push('only this season');
  const text = words.join(', ');
  return text && text[0].toUpperCase() + text.slice(1);
}




interface Props {
  section: MenuSectionType;
  isEven: boolean;
}

export default function MenuSection({ section, isEven }: Props) {
  const headingId = `${section.id}-heading`;
  const farmHref = (farmId: string) => `/farmers/#${farmId}`;

  return (
    <section
      id={section.id}
      aria-labelledby={headingId}
      className={`scroll-mt-[calc(var(--nav-height)+52px)] px-5 py-16 md:px-8 md:py-20 ${isEven ? 'bg-linen' : 'bg-paper'}`}
    >
      <div className="mx-auto max-w-3xl">
        {/* Banner photo */}
        <div className="print-hide relative mb-10 aspect-[21/9] overflow-hidden rounded-sm">
          <Image
            src={asset(section.image)}
            alt={section.imageAlt}
            fill
            className="object-cover"
            sizes="(min-width: 768px) 768px, 100vw"
          />
        </div>

        {/* Section heading + horizontal rule */}
        <div className="mb-8 flex items-center gap-6">
          <h2
            id={headingId}
            className="whitespace-nowrap font-display text-3xl font-semibold text-forest md:text-4xl"
          >
            {section.label}
          </h2>
          <div className="flex-1 border-t border-fog/25" />
        </div>

        {section.items.length === 0 && (
          <p className="font-sans text-lg text-fog-dark">Nothing here is marked for that tonight. Most dishes can be changed if you tell us when you reserve.</p>
        )}

        {/* Item list */}
        <ul
          className="divide-y divide-fog/15"
        >
          {section.items.map((item) => (
            <li
              key={item.name}
              className="print-avoid-break group -mx-3 rounded-sm px-3 py-6 transition-colors duration-200 hover:bg-forest/[0.04] md:py-7"
            >
              {/* Desktop: 12-col grid. Mobile: flex column. */}
              <div className="grid-cols-12 gap-4 md:grid md:items-start">

                {/* Left content block: col 1-7 */}
                <div className="md:col-span-7">
                  <div className="flex items-start justify-between gap-4 md:block">
                    <h3 className="font-display text-xl font-semibold text-forest md:text-2xl">
                      <span className="link-underline">{item.name}</span>
                    </h3>
                    {/* Price + dietary badges grouped together on mobile */}
                    <span className="flex shrink-0 items-center gap-1.5 md:hidden">
                      <span className="font-sans text-base text-ember">{item.price}</span>
                    </span>
                  </div>
                  <p className="mt-2 max-w-prose font-sans text-base leading-relaxed text-fog-dark">
                    {item.description}
                  </p>
                  {tags(item) && <p className="mt-2 font-sans text-sm text-fog-dark">{tags(item)}</p>}
                  {/* Farm source: visible below description on mobile */}
                  <p className="mt-3 font-sans text-base font-medium text-forest md:hidden">
                    <Link href={farmHref(item.farmId)} className="inline-flex min-h-12 items-center underline decoration-fog/40 underline-offset-4 hover:text-ember">
                      {item.farmSource}, {item.farmLocation}
                    </Link>
                  </p>
                </div>

                {/* Farm source: desktop col 8-10 */}
                <div className="hidden md:col-span-3 md:block">
                  <Link
                    href={farmHref(item.farmId)}
                    className="link-underline font-sans text-sm leading-relaxed text-fog-dark hover:text-forest"
                  >
                    {item.farmSource}
                  </Link>
                  <p className="font-sans text-sm text-fog-dark">
                    {item.farmLocation}
                  </p>
                </div>

                {/* Price: col 11-12, right-aligned (desktop) */}
                <div className="hidden md:col-span-2 md:block md:text-right">
                  <span className="font-sans text-base text-ember">
                    {item.price}
                  </span>
                </div>

              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
