import Link from 'next/link';
import { CONTACT, SITE_UPDATED, BUILD_DATE } from '@/data/restaurant';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({
  title: 'Accessibility',
  description: 'How the Harvest Table website works with keyboards, screen readers and zoom, and who to tell when it does not.',
  path: '/accessibility',
});

export default function AccessibilityPage() {
  return (
    <div className="min-h-screen bg-linen">
      <div className="mx-auto max-w-3xl px-5 py-12 md:px-8 md:py-16">
        <h1 className="font-display text-4xl font-semibold text-forest md:text-5xl">Accessibility</h1>
        <p className="mt-2 font-sans text-sm text-gold-dark">
          Last updated: <time dateTime={BUILD_DATE.toISOString().slice(0, 10)}>{SITE_UPDATED}</time>
        </p>

        <div className="mt-10 font-sans text-base leading-relaxed text-ink/80">
          <section className="mb-8">
            <h2 className="font-display text-2xl font-semibold text-forest">What we aim for</h2>
            <p className="mt-2 [overflow-wrap:anywhere]">Anyone should be able to read the menu and ask for a table on this website. We build it to the Web Content Accessibility Guidelines (WCAG) 2.2, level AA. We check it with automated tools, by keyboard alone and in high contrast mode. People who use a screen reader every day have not tested it yet.</p>
          </section>

          <section className="mb-8">
            <h2 className="font-display text-2xl font-semibold text-forest">How the site works</h2>
            <p className="mt-2 [overflow-wrap:anywhere]">Every page can be used with a keyboard alone. Text keeps strong contrast and can be enlarged to 200 percent. Pictures that carry information are described in words, and form errors are written out next to the field. If your device is set to reduce motion, the photos at the top of the page hold still.</p>
          </section>

          <section className="mb-8">
            <h2 className="font-display text-2xl font-semibold text-forest">What still falls short</h2>
            <p className="mt-2 [overflow-wrap:anywhere]">The photos behind the opening are decoration. The chat assistant writes its own answers and can get things wrong. Everything it knows is also on the pages, so you never need it.</p>
          </section>

          <section className="mb-8">
            <h2 className="font-display text-2xl font-semibold text-forest">Visiting us</h2>
            <p className="mt-2 [overflow-wrap:anywhere]">Tell us in the reservation form or by phone if you need a step-free table, room for a wheelchair or a service dog, a larger-print menu or a quieter corner.</p>
          </section>

          <section className="mb-8">
            <h2 className="font-display text-2xl font-semibold text-forest">Tell us</h2>
            <p className="mt-2 [overflow-wrap:anywhere]">If something on this site gets in your way, email {CONTACT.email} or call {CONTACT.phone}. Tell us the page and what you were trying to do, and we will give you the same information another way while we fix it.</p>
          </section>

          <div className="mt-12 border-t border-forest/10 pt-6">
            <Link href="/" className="inline-flex min-h-12 items-center text-sm text-gold-dark underline-offset-4 hover:underline">
              Back to home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}