// One job: site footer. Brand column (address, directions, phone), nav links,
// hours, and visit CTA. Four columns on desktop, stacked with dividers on
// mobile.

import Link from 'next/link';
import Image from 'next/image';
import { asset } from '@/lib/basePath';
import { HOURS, CONTACT, PHONE_HREF } from '@/data/restaurant';

const NAV_LINKS = [
  { label: 'Menu', href: '/menu' },
  { label: 'Farmers', href: '/farmers' },
  { label: 'Reservations', href: '/reservations' },
  { label: 'Events', href: '/events' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export default function Footer() {
  return (
    <footer className="bg-forest text-linen">

      {/* Main grid */}
      <div className="mx-auto max-w-content px-5 py-16 md:px-8">
        <div className="grid grid-cols-1 gap-0 md:grid-cols-2 md:gap-10 lg:grid-cols-4">

          {/* Col 1: Brand */}
          <div className="flex flex-col items-center pb-10 text-center md:items-start md:pb-0 md:text-left">
            <Link href="/" className="inline-flex items-center gap-3">
              <Image
                src={asset('/logo.svg')}
                alt=""
                width={48}
                height={48}
                className="h-12 w-12 flex-shrink-0"
              />
              <span className="font-display text-2xl text-linen">{CONTACT.name}</span>
            </Link>
            <address className="mt-5 not-italic font-sans text-base leading-relaxed text-linen/70">
              {CONTACT.address}<br />
              {CONTACT.city}
            </address>
            <a
              href={PHONE_HREF}
              className="mt-3 flex min-h-12 items-center font-sans text-base text-gold transition-opacity hover:opacity-80"
            >
              {CONTACT.phone}
            </a>
            <a
              href={`mailto:${CONTACT.email}`}
              className="flex min-h-12 items-center font-sans text-sm text-linen/60 transition-colors hover:text-linen/80"
            >
              {CONTACT.email}
            </a>
          </div>

          {/* Divider - mobile only */}

          {/* Col 2: Nav links */}
          <div className="hidden flex-col md:flex md:items-start md:py-0 md:text-left">
            <h2 className="font-sans text-base font-medium text-gold">Explore</h2>
            <nav aria-label="Footer navigation">
              <ul className="mt-4 space-y-2 md:space-y-3">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-flex min-h-12 items-center font-sans text-base text-linen/80 transition-colors hover:text-linen md:min-h-0 md:text-sm"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Divider - mobile only */}
          <div className="border-t border-linen/10 md:hidden" />

          {/* Col 3: Hours */}
          <div className="flex flex-col items-center py-10 text-center md:items-start md:py-0 md:text-left">
            <h2 className="font-sans text-base font-medium text-gold">Hours</h2>
            <dl className="mt-4 space-y-3">
              {HOURS.map((entry) => (
                <div key={entry.day} className="flex flex-col items-center gap-0.5 md:items-start">
                  <dt className="font-sans text-base text-linen/80 md:text-sm">{entry.day}</dt>
                  <dd className="font-sans text-sm text-linen/85">{entry.time}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Divider - mobile only */}
          <div className="border-t border-linen/10 md:hidden" />

          {/* Col 4: Visit + social */}
          <div className="flex flex-col items-center pt-10 text-center md:items-start md:pt-0 md:text-left">
            <h2 className="font-sans text-base font-medium text-gold">Reservations</h2>
            <Link
              href="/reservations"
              className="mt-4 inline-flex min-h-[48px] items-center rounded-full bg-gold px-6 py-2.5 font-sans text-base font-semibold text-forest transition-opacity hover:opacity-90"
            >
              Reserve a table
            </Link>
          </div>

        </div>
      </div>

      {/* Bottom bar */}
      <div>
        <div className="mx-auto flex max-w-content flex-col items-center gap-4 px-5 py-6 md:px-8 lg:flex-row lg:justify-between lg:gap-0">
          <p className="font-sans text-sm text-linen/80">
            &copy; {new Date().getFullYear()} {CONTACT.name}. 
          </p>

          {/* Legal links */}
          <div className="flex flex-wrap justify-center gap-x-6">
            <Link
              href="/privacy-policy"
              className="inline-flex min-h-12 items-center font-sans text-sm text-linen/80 transition-colors hover:text-gold"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-of-service"
              className="inline-flex min-h-12 items-center font-sans text-sm text-linen/80 transition-colors hover:text-gold"
            >
              Terms of Service
            </Link>
            <Link
              href="/accessibility"
              className="inline-flex min-h-12 items-center font-sans text-sm text-linen/80 transition-colors hover:text-gold"
            >
              Accessibility
            </Link>
            <button type="button" data-ask className="inline-flex min-h-12 items-center font-sans text-sm text-linen/80 transition-colors hover:text-gold">
              Ask a question
            </button>
          </div>

          {/* Centered back-to-top with ornament */}
          <a
            href="#top"
            className="group flex min-h-12 items-center gap-2 font-sans text-sm text-linen/85 transition-colors hover:text-gold"
          >
            Back to top
          </a>

          <p className="flex min-h-12 items-center gap-1 font-sans text-sm text-linen/80">
            Built by{' '}
            <a
              href="https://alectronicsolutions.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center text-linen/60 underline-offset-4 transition-colors hover:text-gold/80 hover:underline"
            >
              Alectronic Solutions
            </a>
          </p>
        </div>
        <p className="mx-auto mt-4 max-w-content px-5 pb-4 text-center font-sans text-sm leading-relaxed text-linen/80 md:px-8 lg:text-left">
          Room and table photos from Pexels, by Rachel Claire, Max Griss, Miguel Rivera, Matheus Bertelli, cottonbro studio, Efnan Yılmaz and Kampus Production.
        </p>
      </div>

    </footer>
  );
}