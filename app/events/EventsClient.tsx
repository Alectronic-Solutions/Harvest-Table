'use client';

// One job: list upcoming events as horizontal cards with a date badge, seat
// availability, and the right action for each (reserve seats, join the
// waitlist, or inquire), followed by a newsletter signup strip.

import Image from 'next/image';
import { asset } from '@/lib/basePath';
import { useRef, useState } from 'react';
import type { Event, EventCategory } from '@/data/events';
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

// ── Event card ────────────────────────────────────────────────────────────────

function EventCard({ event, index }: { event: Event; index: number }) {
  const ref = useRef<HTMLDivElement>(null);

  return (
    <article
      ref={ref}
      id={event.id}
      aria-labelledby={`${event.id}-title`}
      className="flex flex-col overflow-hidden bg-paper md:flex-row"
    >
      {/* Image column */}
      <div className="relative aspect-[4/3] flex-shrink-0 overflow-hidden md:aspect-auto md:min-h-[360px] md:w-[42%]">
        <div className="absolute inset-[-24px]">
          <Image
            src={asset(event.image)}
            alt={event.imageAlt}
            fill
            className="object-cover"
            sizes="(min-width: 1024px) 430px, (min-width: 768px) 42vw, 100vw"
          />
        </div>
        {event.soldOut && (
          <div className="absolute inset-0 flex items-center justify-center bg-forest/65">
            <span className="font-display text-3xl font-semibold text-linen">
              The next one is full
            </span>
          </div>
        )}
      </div>

      {/* Content column */}
      <div className="flex flex-1 flex-col justify-between p-6 text-left md:p-10">
        <div>
          <h2 id={`${event.id}-title`} className="font-display text-3xl font-semibold leading-tight text-forest md:text-4xl">
            {event.title}
          </h2>
          <p className="mt-1 font-display text-lg italic text-fog-dark">{event.subtitle}</p>
          <p className="mt-4 max-w-prose text-left font-sans text-base leading-relaxed text-fog-dark">
            {event.description}
          </p>

          <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-fog/20 pt-5 text-left">
            <div>
              <dt className="font-sans text-base font-medium text-fog-dark">Date</dt>
              <dd className="mt-0.5 font-sans text-base text-forest">
                {event.startDate ? <time dateTime={event.startDate}>{event.date}</time> : event.date}
              </dd>
            </div>
            <div>
              <dt className="font-sans text-base font-medium text-fog-dark">Time</dt>
              <dd className="mt-0.5 font-sans text-base text-forest">{event.time}</dd>
            </div>
            <div>
              <dt className="font-sans text-base font-medium text-fog-dark">Price</dt>
              <dd className="mt-0.5 font-sans text-base text-ember">{event.price}</dd>
            </div>
            {event.category !== 'private' && (
              <div>
                <dt className="font-sans text-base font-medium text-fog-dark">Seats</dt>
                <dd className={`mt-0.5 font-sans text-base ${event.soldOut ? 'text-ember' : 'text-forest'}`}>
                  {event.soldOut ? `${event.seats}, all taken for the next one` : event.seats}
                </dd>
              </div>
            )}
          </dl>
        </div>

        <div className="mt-8 flex justify-center md:justify-start">
          {event.soldOut ? (
            <WaitlistForm event={event} />
          ) : event.category === 'private' ? (
            <ButtonLink href="/contact/?inquiry=private-dining">Inquire About Private Dining</ButtonLink>
          ) : (
            <ButtonLink href={`/reservations/?event=${event.id}`}>Reserve Seats</ButtonLink>
          )}
        </div>
      </div>
    </article>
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
  return (
    <>
      <EventsHero />

      <section aria-label="Upcoming events" className="bg-linen px-5 py-16 md:px-8 md:py-24">
        <div className="mx-auto max-w-5xl space-y-10 md:space-y-14">
          {events.map((event, i) => (
            <EventCard key={event.id} event={event} index={i} />
          ))}
        </div>
      </section>

      <NewsletterStrip />
    </>
  );
}
