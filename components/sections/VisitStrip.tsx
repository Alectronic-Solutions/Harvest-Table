// One job: answer "when are you open and how do I get there" on the homepage.
// Hours, address with directions, phone, parking, and a lazy-loaded map.

import Image from 'next/image';
import css from './alive.module.css';
import { asset } from '@/lib/basePath';
import { CONTACT, HOURS, PHONE_HREF } from '@/data/restaurant';

export default function VisitStrip() {
  return (
    <section aria-labelledby="visit-heading" className="bg-linen py-16 md:py-24">
      <div className="mx-auto grid max-w-content grid-cols-1 gap-10 px-5 md:grid-cols-12 md:gap-12 md:px-8">
        <div className="text-left md:col-span-5">
          <h2 id="visit-heading" className="font-display text-4xl font-semibold text-forest md:text-5xl">
            Visit us
          </h2>
          <p className="mt-4 max-w-sm text-left font-sans text-base leading-relaxed text-fog-dark">
            In downtown Lodi, a short walk from the train depot and the wine
            district tasting rooms.
          </p>

          <address className="mt-8 not-italic">
            <p className="font-sans text-lg text-forest">
              {CONTACT.address}
              <br />
              {CONTACT.city}
            </p>
            <a
              href={PHONE_HREF}
              className="mt-2 inline-flex min-h-12 items-center font-sans text-base text-ember transition-opacity hover:opacity-80"
            >
              {CONTACT.phone}
            </a>
          </address>

          <h3 className="mt-6 font-sans text-base font-medium text-fog-dark">Hours</h3>
          <dl className="mx-auto mt-3 max-w-sm divide-y divide-fog/20 border-y border-fog/20 md:mx-0">
            {HOURS.map((h) => (
              <div key={h.day} className="flex items-baseline justify-between gap-4 py-2.5">
                <dt className="font-sans text-sm text-forest">{h.day}</dt>
                <dd className="text-right font-sans text-sm text-fog-dark">{h.time}</dd>
              </div>
            ))}
          </dl>

          <p className="mt-6 max-w-sm text-left font-sans text-base leading-relaxed text-fog-dark">
            <span className="font-medium text-forest">Parking:</span> free street
            parking on Harvest Lane after 5 pm, and a public lot on Sacramento Street two
            minutes away.
          </p>

        </div>

        <div className="md:col-span-7">
          <div className={`${css.frame} relative h-[300px] md:h-full md:min-h-[440px]`}>
            <Image src={asset('/images/window-table.webp')} alt="A table for two at the window after dark" fill className="object-cover" sizes="(min-width: 768px) 58vw, 100vw" />
          </div>
        </div>
      </div>
    </section>
  );
}
