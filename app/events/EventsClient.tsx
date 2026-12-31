'use client';

// One job: show what is coming at the table. The monthly dinner leads, the
// once-a-year dinners read like a menu, and the private room closes.

import Image from 'next/image';
import { asset } from '@/lib/basePath';
import { useState } from 'react';
import type { Event } from '@/data/events';
import SetTable from '@/components/table/SetTable';
import { useDemoForm } from '@/components/DemoModal';
import { ButtonLink, buttonClasses } from '@/components/ui/Button';

// ── Hero ──────────────────────────────────────────────────────────────────────

function EventsHero() {
  return (
    <SetTable title="Special dinners" plates={['fivemile', 'oakrow', 'deltaspirit']}>
      <p>A handful each season: in the vineyard, at the pass and around the holidays.</p>
    </SetTable>
  );
}

// ── Waitlist (sold-out events) ────────────────────────────────────────────────

function WaitlistForm({ event }: { event: Event }) {
  const { handleSubmit, modal } = useDemoForm();
  const [open, setOpen] = useState(false);
  const inputId = `waitlist-${event.id}`;

  if (!open) {
    return (
      <button type="button" onClick={() => setOpen(true)} className={buttonClasses('outline')}>
        Join the Waitlist
      </button>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex max-w-md flex-col gap-3 sm:flex-row">
      {modal}
      <input type="hidden" name="event" value={event.title} />
      <input type="text" name="_honey" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <label htmlFor={inputId} className="sr-only">Email for the {event.title} waitlist</label>
      <input
        id={inputId}
        type="email"
        name="email"
        required
        autoComplete="email"
        placeholder="your@email.com"
        className="min-h-[48px] flex-1 rounded-full border border-fog/40 bg-transparent px-5 font-sans text-sm text-ink placeholder:text-fog-dark/70 focus:border-forest focus:outline-none focus:ring-2 focus:ring-gold-dark"
      />
      <button type="submit" className={buttonClasses('primary')}>
        Notify Me
      </button>
    </form>
  );
}

// ── The three parts of the page ───────────────────────────────────────────────

/** Short facts in one line of reading, the way a host would say them. */
function Facts({ event, className = '' }: { event: Event; className?: string }) {
  return (
    <dl className={`flex flex-wrap gap-x-8 gap-y-3 font-sans text-base ${className}`}>
      <div>
        <dt className="sr-only">Time</dt>
        <dd>{event.time}</dd>
      </div>
      <div>
        <dt className="sr-only">Price</dt>
        <dd>{event.price}</dd>
      </div>
      <div>
        <dt className="sr-only">Seats</dt>
        <dd>{event.seats} seats</dd>
      </div>
    </dl>
  );
}

/** The dinner that comes round every month leads the page. */
function MonthlyTable({ event }: { event: Event }) {
  return (
    <section
      id={event.id}
      aria-labelledby={`${event.id}-title`}
      className="grid bg-paper lg:min-h-[640px] lg:grid-cols-[1.15fr_1fr]"
    >
      <div className="relative aspect-[4/3] lg:aspect-auto">
        <Image src={asset(event.image)} alt={event.imageAlt} fill priority className="object-cover" sizes="(min-width: 1024px) 54vw, 100vw" />
      </div>
      <div className="flex flex-col justify-center px-5 py-14 text-left md:px-12 lg:px-16">
        <h2 id={`${event.id}-title`} className="font-display text-5xl font-semibold leading-none text-forest md:text-7xl">
          {event.title}
        </h2>
        <p className="mt-3 font-display text-2xl text-ember md:text-3xl">{event.date}</p>
        <p className="mt-6 max-w-prose font-sans text-lg leading-relaxed text-ink">{event.description}</p>
        <Facts event={event} className="mt-6 text-forest" />
        {event.soldOut && <p className="mt-6 font-sans text-base text-ink">The next one is full. Leave your email and we will write if a seat opens.</p>}
        <div className="mt-6">
          {event.soldOut ? <WaitlistForm event={event} /> : <ButtonLink href={`/reservations/?event=${event.id}`}>Reserve Seats</ButtonLink>}
        </div>
      </div>
    </section>
  );
}

/** Dinners that happen once a year, written out like courses on a menu. */
function YearlyDinners({ events }: { events: Event[] }) {
  return (
    <section aria-labelledby="yearly-title" className="bg-linen px-5 py-20 text-left md:px-8 md:py-28">
      <div className="mx-auto max-w-6xl">
        <h2 id="yearly-title" className="font-display text-4xl font-semibold text-forest md:text-6xl">
          Once a year
        </h2>
        <ol className="mt-10 md:mt-14">
          {events.map((event) => (
            <li
              key={event.id}
              id={event.id}
              className="grid gap-x-12 gap-y-6 border-t border-forest/30 py-10 md:grid-cols-[1fr_260px] md:py-12 lg:grid-cols-[300px_1fr_300px]"
            >
              <p className="font-display text-2xl leading-snug text-ember lg:text-3xl">{event.date}</p>
              <div className="md:col-start-1 lg:col-start-2">
                <h3 className="font-display text-3xl font-semibold leading-tight text-forest md:text-4xl">{event.title}</h3>
                <p className="mt-3 max-w-prose font-sans text-base leading-relaxed text-ink">{event.description}</p>
                <Facts event={event} className="mt-5 text-forest" />
                <div className="mt-6">
                  <ButtonLink href={`/reservations/?event=${event.id}`} variant="outline">Reserve seats</ButtonLink>
                </div>
              </div>
              <div className="relative aspect-[4/3] md:col-start-2 md:row-span-2 md:row-start-1 md:aspect-[4/5] lg:col-start-3 lg:row-span-1 lg:aspect-square">
                <Image src={asset(event.image)} alt={event.imageAlt} fill className="object-cover" sizes="(min-width: 768px) 300px, 100vw" />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** The private room: the photo sets the scene, the words stand on plain paper. */
function PrivateRoom({ event }: { event: Event }) {
  return (
    <section id={event.id} aria-labelledby={`${event.id}-title`} className="bg-paper px-5 py-20 text-left md:px-8 md:py-28">
      <div className="mx-auto grid max-w-6xl items-end gap-x-16 gap-y-10 md:grid-cols-[1fr_1fr]">
        <div>
          <h2 id={`${event.id}-title`} className="font-display text-4xl font-semibold leading-tight text-forest md:text-6xl">
            Or take the whole room
          </h2>
          <p className="mt-6 max-w-prose font-sans text-lg leading-relaxed text-ink">{event.description}</p>
          <div className="mt-8">
            <ButtonLink href="/contact/?inquiry=private-dining">Ask about private dining</ButtonLink>
          </div>
        </div>
        <div className="relative aspect-[4/5]">
          <Image src={asset(event.image)} alt={event.imageAlt} fill className="object-cover" sizes="(min-width: 768px) 50vw, 100vw" />
        </div>
      </div>
    </section>
  );
}

// ── Newsletter strip ──────────────────────────────────────────────────────────

function NewsletterStrip() {
  const { handleSubmit, modal } = useDemoForm();
  return (
    <section aria-labelledby="newsletter-heading" className="bg-forest py-16 md:py-20" data-hide-mobile-bar>
      {modal}
      <div className="mx-auto max-w-2xl px-5 text-center">
        <h2 id="newsletter-heading" className="font-display text-4xl font-normal text-linen">Be the first to know</h2>
        <p className="mt-3 font-sans text-sm text-linen/75">
          Events sell out quickly. We announce new dinners to our list before anyone else.
        </p>
        <form onSubmit={handleSubmit} className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row">
          <input type="text" name="_honey" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
          <label htmlFor="newsletter-email" className="sr-only">
            Email address
          </label>
          <input
            id="newsletter-email"
            type="email"
            name="email"
            required
            autoComplete="email"
            placeholder="your@email.com"
            className="min-h-[48px] flex-1 rounded-full border border-linen/30 bg-transparent px-5 font-sans text-sm text-linen placeholder:text-linen/50 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-2 focus:ring-offset-forest"
          />
          <button type="submit" className={buttonClasses('primary', 'dark')}>
            Notify Me
          </button>
        </form>
        <p className="mt-4 font-sans text-sm text-linen/80">
          A few emails a season. Unsubscribe anytime.
        </p>
      </div>
    </section>
  );
}

// ── Page root ─────────────────────────────────────────────────────────────────

export default function EventsClient({ events }: { events: Event[] }) {
  const monthly = events.find((e) => e.category === 'chefs-table');
  const room = events.find((e) => e.category === 'private');
  return (
    <>
      <EventsHero />

      {monthly && <MonthlyTable event={monthly} />}
      <YearlyDinners events={events.filter((e) => e !== monthly && e !== room)} />
      {room && <PrivateRoom event={room} />}

      <NewsletterStrip />
    </>
  );
}
