import type { Metadata } from 'next';
import Link from 'next/link';
import { pageUrl } from '@/lib/basePath';

export const metadata: Metadata = {
  title: 'Thank You',
  description: 'What a guest sees after asking for a table.',
  robots: { index: false, follow: true },
  alternates: { canonical: pageUrl('/thank-you') },
};

export default function ThankYouPage() {
  return (
    <section className="flex min-h-[calc(100svh-36px-80px)] items-center justify-center bg-linen px-5">
      <div className="text-center">
        <div className="mx-auto mb-6 h-0.5 w-12 bg-gold" />
        <h1 className="font-display text-5xl font-semibold text-forest">
          Thank you.
        </h1>
        <p className="mx-auto mt-4 max-w-sm font-sans text-base leading-relaxed text-fog-dark">
          This is a demo restaurant, so no table is held. On a working site,
          the host would confirm within 2 hours.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex min-h-[48px] items-center rounded-full bg-gold px-8 py-3 font-sans text-base font-semibold text-forest transition-opacity hover:opacity-90"
        >
          Back to home
        </Link>
      </div>
    </section>
  );
}
