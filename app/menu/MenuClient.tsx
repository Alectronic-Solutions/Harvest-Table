'use client';

// The full menu page. Five parts: page hero, sticky section nav, menu sections
// (looped from data), wine and dietary notes, bottom CTA. The sticky nav uses
// IntersectionObserver to track the active section as the user scrolls.

import Image from 'next/image';
import { asset } from '@/lib/basePath';
import { useEffect, useRef, useState } from 'react';
import { MENU, type DietaryFlag } from '@/data/menu';
import { CURRENT_SEASON, MENU_UPDATED } from '@/data/restaurant';
import { ButtonLink } from '@/components/ui/Button';
import SetTable from '@/components/table/SetTable';
import MenuSection from '@/components/menu/MenuSection';

// ── PART 1: Page hero ────────────────────────────────────────────────────────

function MenuHero() {
  return (
    <SetTable title={`The ${CURRENT_SEASON.split(' ')[0].toLowerCase()} menu`} scene="menu">
      <p>Every dish names the farm it came from. Some are only here while the crop is.</p>
      <p className="mt-3">Updated {MENU_UPDATED}</p>
    </SetTable>
  );
}

// ── PART 2: Sticky section nav ───────────────────────────────────────────────

function SectionNav({ activeId }: { activeId: string }) {
  return (
    <div data-section-nav className="print-hide sticky top-16 z-40 bg-linen/95 backdrop-blur-sm md:top-20">
      <div className="mx-auto flex h-[52px] max-w-3xl items-center justify-between gap-6 overflow-x-auto px-5 scrollbar-none scroll-fade-end md:px-0">
        <nav aria-label="Menu sections" className="flex min-w-max gap-7 md:gap-8">
          {MENU.map((section) => {
            const isActive = activeId === section.id;
            return (
              <a
                key={section.id}
                href={`#${section.id}`}
                aria-current={isActive ? 'true' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById(section.id)?.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start',
                  });
                }}
                className={`relative flex h-[52px] items-center whitespace-nowrap font-sans text-base font-medium transition-colors duration-200 ${
                  isActive ? 'text-gold-dark' : 'text-fog-dark hover:text-ink'
                }`}
              >
                {section.navLabel}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-gold" />
                )}
              </a>
            );
          })}
        </nav>
        <button
          type="button"
          onClick={() => window.print()}
          className="hidden min-h-[40px] items-center gap-2 whitespace-nowrap rounded-full border border-fog/40 px-4 font-sans text-sm text-fog-dark transition-colors hover:border-forest hover:text-forest md:inline-flex"
        >
          Print menu
        </button>
      </div>
    </div>
  );
}

// ── Dietary filter ──

const DIETS: { id: DietaryFlag | 'all'; label: string }[] = [
  { id: 'all', label: 'Everything' },
  { id: 'V', label: 'Vegetarian' },
  { id: 'VE', label: 'Vegan' },
  { id: 'GF', label: 'Gluten-free' },
];

// A vegan dish is vegetarian too.
function suits(flags: DietaryFlag[] | undefined, diet: DietaryFlag | 'all') {
  if (diet === 'all') return true;
  return !!flags?.includes(diet) || (diet === 'V' && !!flags?.includes('VE'));
}

function DietaryFilter({ diet, onPick, shown, total }: { diet: DietaryFlag | 'all'; onPick: (d: DietaryFlag | 'all') => void; shown: number; total: number }) {
  return (
    <div className="print-hide bg-linen px-5 pb-2 pt-10 md:px-8">
      <div className="mx-auto max-w-3xl">
        <fieldset>
          <legend className="font-display text-2xl font-semibold text-forest">What can you eat?</legend>
          <div className="mt-4 flex flex-wrap gap-x-7 gap-y-1">
            {DIETS.map((d) => (
              <label key={d.id} className="flex min-h-12 cursor-pointer items-center gap-3 font-sans text-lg text-ink">
                <input type="radio" name="diet" checked={diet === d.id} onChange={() => onPick(d.id)} className="h-5 w-5 accent-forest" />
                {d.label}
              </label>
            ))}
          </div>
        </fieldset>
        <p role="status" className="mt-2 font-sans text-base text-fog-dark">
          {diet === 'all' ? `All ${total} dishes` : `${shown} of ${total} dishes, as they are written`}. Tell us about allergies when you reserve.
        </p>
      </div>
    </div>
  );
}

// ── PART 4: Wine and dietary notes ──────────────────────────────────────────

function DrinksNote() {
  return (
    <div className="bg-linen px-5 py-16 md:px-8">
      <div className="mx-auto max-w-3xl">
        <div className="grid grid-cols-1 gap-10 text-left md:grid-cols-2 md:gap-12">
          <div>
            <h2 className="font-display text-2xl font-semibold text-forest">
              The wine list
            </h2>
            <p className="mt-3 font-sans text-base leading-relaxed text-fog-dark">
              We pour small-production wines from Lodi and the Sierra foothills,
              chosen to go with what is on the menu that week. Old-vine
              Zinfandel is always open. Corkage is $20 per bottle.
            </p>
          </div>
          <div>
            <h2 className="font-display text-2xl font-semibold text-forest">
              Dietary needs
            </h2>
            <p className="mt-3 font-sans text-base leading-relaxed text-fog-dark">
              Most dishes can be adjusted for dietary needs with advance notice.
              Please mention any allergies or restrictions when you reserve.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── PART 5: Bottom CTA ───────────────────────────────────────────────────────

function BottomCta() {
  return (
    <section className="print-hide bg-forest py-16 text-center md:py-20">
      <div className="px-5">
        <h2 className="font-display text-4xl font-normal text-linen md:text-5xl">
          Ready to sit down?
        </h2>
        <p className="mt-3 font-sans text-sm text-linen/75">
          Dinner Tuesday through Saturday. Brunch on Sunday.
        </p>
        <ButtonLink href="/reservations" tone="dark" className="mt-8">
          Reserve a table
        </ButtonLink>
      </div>
    </section>
  );
}

// ── Page root ────────────────────────────────────────────────────────────────

export default function MenuClient() {
  const [activeId, setActiveId] = useState(MENU[0].id);
  const [diet, setDiet] = useState<DietaryFlag | 'all'>('all');
  const menu = MENU.map((s) => ({ ...s, items: s.items.filter((i) => suits(i.dietaryFlags, diet)) }));
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    // Track which section is most visible. When a section crosses the 50%
    // threshold into view, promote it as the active nav item.
    const sectionEls = MENU.map((s) => document.getElementById(s.id)).filter(Boolean) as HTMLElement[];

    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { threshold: 0.25, rootMargin: '-80px 0px -40% 0px' }
    );

    sectionEls.forEach((el) => observerRef.current?.observe(el));
    return () => observerRef.current?.disconnect();
  }, []);

  return (
    <>
      <MenuHero />
      <SectionNav activeId={activeId} />
      <DietaryFilter diet={diet} onPick={setDiet} shown={menu.reduce((n, s) => n + s.items.length, 0)} total={MENU.reduce((n, s) => n + s.items.length, 0)} />
      {menu.map((section, i) => (
        <MenuSection key={section.id} section={section} isEven={i % 2 === 0} />
      ))}
      <DrinksNote />
      <BottomCta />
    </>
  );
}
