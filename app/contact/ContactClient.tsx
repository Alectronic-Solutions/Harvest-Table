'use client';

// One job: contact page. Hero, three-column layout (visit info / map / form),
// and a careers + press strip. Form pre-selects inquiry type from URL params.

import Image from 'next/image';
import { asset } from '@/lib/basePath';
import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { CONTACT, HOURS, PHONE_HREF } from '@/data/restaurant';
import SetTable from '@/components/table/SetTable';
import { useDemoForm } from '@/components/DemoModal';

// ── Hero ──────────────────────────────────────────────────────────────────────

function ContactHero() {
  return (
    <SetTable title="Get in touch" plates={['mercier', 'beeline', 'blueheron']}>
      <p>Call <a className="underline underline-offset-4" href={PHONE_HREF}>{CONTACT.phone}</a> for tonight. For everything else, write to us below.</p>
    </SetTable>
  );
}

// ── Inquiry form (reads URL params) ───────────────────────────────────────────

const INQUIRY_OPTIONS = [
  { value: 'general', label: 'General question' },
  { value: 'press', label: 'Press or media' },
  { value: 'private-dining', label: 'Private dining' },
  { value: 'careers', label: 'Careers' },
  { value: 'farm-partnership', label: 'Farm partnership' },
  { value: 'other', label: 'Other' },
];

function InquiryForm() {
  const { handleSubmit, modal } = useDemoForm();
  const params = useSearchParams();
  const rawInquiry = params.get('inquiry') ?? '';

  const matchedOption = INQUIRY_OPTIONS.find(
    (o) => o.value === rawInquiry || rawInquiry.startsWith(o.value)
  );
  const defaultInquiry = rawInquiry === 'private-dining'
    ? 'private-dining'
    : matchedOption
    ? matchedOption.value
    : '';

  return (
    <div>
      {modal}
      <p className="font-sans text-base font-medium text-gold-dark">Send a message</p>
      <div className="mt-3 mb-6 border-t border-fog/25" />

      <form onSubmit={handleSubmit} className="space-y-6">
        <input type="text" name="_honey" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

        <div>
          <label htmlFor="contact-name" className="block font-sans text-base font-medium text-fog-dark mb-2">
            Name
          </label>
          <input
            id="contact-name"
            type="text"
            name="name"
            required
            autoComplete="name"
            className="w-full min-h-[48px] border-0 border-b border-fog/40 bg-transparent py-3 font-sans text-base text-ink focus:border-forest focus:outline-none focus:ring-2 focus:ring-gold-dark transition-colors md:text-sm"
          />
        </div>

        <div>
          <label htmlFor="contact-email" className="block font-sans text-base font-medium text-fog-dark mb-2">
            Email
          </label>
          <input
            id="contact-email"
            type="email"
            name="email"
            required
            autoComplete="email"
            inputMode="email"
            className="w-full min-h-[48px] border-0 border-b border-fog/40 bg-transparent py-3 font-sans text-base text-ink focus:border-forest focus:outline-none focus:ring-2 focus:ring-gold-dark transition-colors md:text-sm"
          />
        </div>

        <div>
          <label htmlFor="contact-inquiry-type" className="block font-sans text-base font-medium text-fog-dark mb-2">
            Inquiry type
          </label>
          <select
            id="contact-inquiry-type"
            name="inquiry_type"
            defaultValue={defaultInquiry}
            className="w-full min-h-[48px] border-0 border-b border-fog/40 bg-transparent py-3 text-left font-sans text-base text-ink focus:border-forest focus:outline-none focus:ring-2 focus:ring-gold-dark transition-colors md:text-sm appearance-none cursor-pointer"
          >
            <option value="">Select one</option>
            {INQUIRY_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="contact-message" className="block font-sans text-base font-medium text-fog-dark mb-2">
            Message
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            required
            className="w-full min-h-[48px] border-0 border-b border-fog/40 bg-transparent py-3 font-sans text-base text-ink focus:border-forest focus:outline-none focus:ring-2 focus:ring-gold-dark transition-colors md:text-sm resize-none"
          />
        </div>

        <button
          type="submit"
          className="w-full min-h-[52px] rounded-full bg-gold py-4 font-sans text-base font-semibold text-forest transition-all duration-300 hover:scale-[1.01] hover:bg-gold/90"
        >
          Send Message
        </button>
      </form>
    </div>
  );
}

// ── Contact content (3 columns) ───────────────────────────────────────────────

function ContactContent() {
  return (
    <section className="bg-linen px-5 py-16 md:px-8 md:py-24" data-hide-mobile-bar>
      <div className="mx-auto max-w-5xl">
        <div className="grid grid-cols-1 gap-14 md:grid-cols-3 md:gap-12">

          {/* Column 1: Visit info */}
          <div
            className="text-left"
          >
            <p className="font-sans text-base font-medium text-gold-dark">Find us</p>
            <div className="mt-3 mb-6 border-t border-fog/25" />

            <address className="not-italic font-sans text-base leading-relaxed text-forest">
              {CONTACT.address}
              <br />
              {CONTACT.city}
            </address>

            <div className="mt-4">
              <p className="font-sans text-base font-medium text-fog-dark">Reservations</p>
              <a
                href={PHONE_HREF}
                className="mt-1 flex min-h-12 items-center font-sans text-base text-forest transition-colors hover:text-ember"
              >
                {CONTACT.phone}
              </a>
            </div>

            <div className="mt-4">
              <p className="font-sans text-base font-medium text-fog-dark">General inquiries</p>
              <a
                href={`mailto:${CONTACT.email}`}
                className="mt-1 flex min-h-12 items-center font-sans text-sm text-forest transition-colors hover:text-ember"
              >
                {CONTACT.email}
              </a>
            </div>

            <div className="mt-8">
              <p className="mb-3 font-sans text-base font-medium text-fog-dark">Hours</p>
              {HOURS.map((h) => (
                <div
                  key={h.day}
                  className="flex justify-between border-b border-fog/15 py-2"
                >
                  <span className="font-sans text-sm text-forest">{h.day}</span>
                  <span className="font-sans text-sm text-fog-dark">{h.time}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Column 2: Map */}
          <div
            className="text-left"
          >
            <p className="font-sans text-base font-medium text-gold-dark">Location</p>
            <div className="mt-3 mb-6 border-t border-fog/25" />

            <div className="relative h-[220px] md:h-[300px]">
              <Image src={asset('/images/restaurant-interior.webp')} alt="Evening light through the front windows of the dining room" fill className="object-cover" sizes="(min-width: 768px) 33vw, 100vw" />
            </div>

            <p className="mt-4 font-sans text-sm text-fog-dark">
              Free street parking on Main after 5 pm. Public lot on Sacramento Street, two minutes on foot.
            </p>
          </div>

          {/* Column 3: Inquiry form */}
          <div
            className="text-left"
          >
            <Suspense fallback={<div className="h-96" />}>
              <InquiryForm />
            </Suspense>
          </div>

        </div>
      </div>
    </section>
  );
}

// ── Careers + Press strip ─────────────────────────────────────────────────────

function CareersAndPress() {
  return (
    <section className="bg-paper px-5 py-16 md:px-8">
      <div className="mx-auto max-w-5xl">
        <div className="grid grid-cols-1 divide-y divide-fog/20 md:grid-cols-2 md:divide-x md:divide-y-0">

          {/* Careers */}
          <div
            className="py-10 text-left md:py-0 md:pr-12"
          >
            <h2 className="font-display text-2xl font-semibold text-forest">
              We are always looking for people who care about food.
            </h2>
            <p className="mt-3 font-sans text-base leading-relaxed text-fog-dark">
              Send your resume and a note about why you want to cook or serve at Harvest Table.
              We read every message.
            </p>
            <a
              href="mailto:careers@harvesttable.example"
              className="mt-4 inline-flex min-h-12 items-center font-sans text-sm text-ember underline underline-offset-4"
            >
              careers@harvesttable.example
            </a>
          </div>

          {/* Press */}
          <div
            className="py-10 text-left md:py-0 md:pl-12"
          >
            <h2 className="font-display text-2xl font-semibold text-forest">
              We are happy to speak with food writers and journalists.
            </h2>
            <p className="mt-3 font-sans text-base leading-relaxed text-fog-dark">
              For recipe requests, photography access, chef interviews, or event coverage, reach
              out directly. We respond within three business days.
            </p>
            <a
              href="mailto:press@harvesttable.example"
              className="mt-4 inline-flex min-h-12 items-center font-sans text-sm text-ember underline underline-offset-4"
            >
              press@harvesttable.example
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}

// ── Page root ─────────────────────────────────────────────────────────────────

export default function ContactClient() {
  return (
    <>
      <ContactHero />
      <ContactContent />
      <CareersAndPress />
    </>
  );
}
