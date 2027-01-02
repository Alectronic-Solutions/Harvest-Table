'use client';

// One job: sticky primary navigation. Translucent linen bar with the logo on
// the left, links in the center, and the Reserve CTA on the right; it firms
// up with a shadow once scrolled. Mobile: click-to-call plus a hamburger that
// opens a full-screen overlay.

import { useEffect, useState, useRef } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import { AnimatePresence, m } from 'framer-motion';
import { asset } from '@/lib/basePath';
import { CONTACT, PHONE_HREF } from '@/data/restaurant';
import { useFocusTrap } from '@/lib/useFocusTrap';
import { useInertBehind } from '@/components/useInertBehind';

const LINKS = [
  { label: 'Menu', href: '/menu' },
  { label: 'Farmers', href: '/farmers' },
  { label: 'Reservations', href: '/reservations' },
  { label: 'Events', href: '/events' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const wasOpenRef = useRef(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  // Keep Tab inside the open menu (plus the hamburger, which closes it).
  useFocusTrap([menuButtonRef, dialogRef], menuOpen);
  useInertBehind(menuOpen, () => [menuButtonRef.current?.closest('header'), dialogRef.current]);
  const pathname = usePathname();
  const isActive = (href: string) => pathname?.replace(/\/$/, '').endsWith(href) ?? false;

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';

    // Focus management for mobile menu. Only return focus to the hamburger
    // when the menu actually closes, never on first render.
    if (menuOpen && firstLinkRef.current) {
      firstLinkRef.current.focus();
    } else if (!menuOpen && wasOpenRef.current && menuButtonRef.current) {
      menuButtonRef.current.focus();
    }
    wasOpenRef.current = menuOpen;

    if (!menuOpen) return () => { document.body.style.overflow = ''; };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  // Solid when scrolled past the hero top or mobile menu is open.
  const solid = scrolled || menuOpen;

  const textColor = 'text-ink';
  const barColor  = 'bg-ink';

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-500 ${
        solid
          ? 'bg-linen/90 backdrop-blur-md shadow-[0_2px_20px_rgba(0,0,0,0.08)]'
          : 'bg-linen/70 backdrop-blur-sm'
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-content items-center justify-between px-5 md:h-20 md:px-8">

        {/* Left: logo + wordmark (all viewports) */}
        <div className="flex items-center gap-3">
          <Link
            href="/"
            onClick={() => setMenuOpen(false)}
            className="flex min-h-12 items-center gap-2.5"
          >
            <Image
              src={asset('/logo.svg')}
              alt=""
              width={44}
              height={44}
              className="h-9 w-9 md:h-11 md:w-11"
              priority
            />
            <span className={`font-display text-xl font-normal tracking-wide transition-colors duration-300 md:text-2xl ${textColor}`}>
              Harvest Table
            </span>
          </Link>
        </div>

        {/* Center: desktop nav links */}
        <ul className="hidden gap-8 lg:flex">
          {LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={isActive(link.href) ? 'page' : undefined}
                className={`link-underline font-sans text-sm font-medium transition-colors duration-300 ${textColor} ${
                  isActive(link.href) ? 'bg-[length:100%_1px] text-forest' : solid ? 'opacity-80 hover:opacity-100' : 'opacity-100'
                } focus:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Right: mobile hamburger + desktop reserve CTA */}
        <div className="flex items-center justify-end">
          <a
            href={PHONE_HREF}
            aria-label={`Call ${CONTACT.name} at ${CONTACT.phone}`}
            className="flex h-12 w-12 items-center justify-center text-ink lg:hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />
            </svg>
          </a>
          <button
            ref={menuButtonRef}
            type="button"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={(e) => {
              // The bars above the header may still be showing, so the menu starts at the header's real bottom edge.
              document.documentElement.style.setProperty('--menu-top', `${e.currentTarget.closest('header')?.getBoundingClientRect().bottom ?? 0}px`);
              setMenuOpen((v) => !v);
            }}
            className="-mr-2 flex h-12 w-12 items-center justify-center lg:hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-linen"
          >
            <span className="relative block h-[14px] w-6">
              <span className={`absolute left-0 block h-[1.5px] w-6 transition-all duration-300 ${barColor} ${
                menuOpen ? 'top-[6px] rotate-45' : 'top-0'
              }`} />
              <span className={`absolute left-0 top-[6px] block h-[1.5px] w-6 transition-all duration-300 ${barColor} ${
                menuOpen ? 'opacity-0' : 'opacity-100'
              }`} />
              <span className={`absolute left-0 block h-[1.5px] w-6 transition-all duration-300 ${barColor} ${
                menuOpen ? 'top-[6px] -rotate-45' : 'top-[12px]'
              }`} />
            </span>
          </button>

          <Link
            href="/reservations"
            className="hidden rounded-full bg-gold px-5 py-2.5 font-sans text-base font-semibold text-forest transition-all duration-300 hover:scale-[1.02] hover:opacity-90 lg:inline-block focus:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-linen"
          >
            Reserve a table
          </Link>
        </div>
      </nav>

      {/* Mobile full-screen overlay, portaled to <body> so it isn't clipped by
          the header's backdrop-blur, which creates a containing block for any
          fixed-position descendant and would otherwise shrink this panel down
          to the header's own height. */}
      {mounted && createPortal(
        <AnimatePresence>
          {menuOpen && (
            <m.div
              ref={dialogRef}
              role="navigation"
              aria-label="Mobile"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="fixed inset-0 top-[var(--menu-top,4rem)] z-40 flex flex-col bg-forest pb-10 pt-8 shadow-[0_24px_60px_rgba(0,0,0,0.35)] lg:hidden"
            >
              <ul className="flex flex-1 flex-col justify-center gap-1 px-8">
                {LINKS.map((link, i) => (
                  <m.li
                    key={link.href}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * i + 0.1, duration: 0.3, ease: 'easeOut' }}
                    className="flex items-baseline gap-4 border-b border-linen/10 py-4 first:pt-0"
                  >
                    <span className="font-sans text-sm text-gold">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <Link
                      ref={i === 0 ? firstLinkRef : null}
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      aria-current={isActive(link.href) ? 'page' : undefined}
                      className={`font-display text-4xl font-normal leading-none transition-colors duration-200 hover:text-gold focus:outline-none focus-visible:text-gold focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-forest ${
                        isActive(link.href) ? 'text-gold' : 'text-linen'
                      }`}
                    >
                      {link.label}
                    </Link>
                  </m.li>
                ))}
              </ul>

              <div className="px-8">
                <Link
                  href="/reservations"
                  onClick={() => setMenuOpen(false)}
                  className="flex h-14 items-center justify-center rounded-full bg-gold font-sans text-base font-semibold text-forest transition-transform duration-200 hover:scale-[1.02] focus:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-forest"
                >
                  Reserve a table
                </Link>
                <a
                  href={PHONE_HREF}
                  onClick={() => setMenuOpen(false)}
                  className="mt-2 flex min-h-[48px] items-center justify-center font-sans text-sm tracking-wide text-linen/85 transition-colors duration-200 hover:text-gold focus:outline-none focus-visible:text-gold"
                >
                  {CONTACT.phone}
                </a>
              </div>
            </m.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </header>
  );
}