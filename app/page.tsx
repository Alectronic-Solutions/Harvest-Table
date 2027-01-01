import type { Metadata } from 'next';
import dynamic from 'next/dynamic';
import { pageUrl } from '@/lib/basePath';
import { pageOpenGraph } from '@/lib/metadata';
import LongTable from '@/components/table/LongTable';
import { OpeningVideo } from '@/components/table/OpeningVideo';
import { ButtonLink } from '@/components/ui/Button';
import VisitStrip from '@/components/sections/VisitStrip';

// Below-the-fold sections: still server-rendered into the static HTML (so
// content stays crawlable and there's no layout shift), but split into their
// own JS chunks instead of the initial page bundle.
const MenuPreview = dynamic(() => import('@/components/sections/MenuPreview'));
const Farmers = dynamic(() => import('@/components/sections/Farmers'));
const ReservationSection = dynamic(() => import('@/components/sections/ReservationSection'));
const TheSpace = dynamic(() => import('@/components/sections/TheSpace'));
const PrivateDining = dynamic(() => import('@/components/sections/PrivateDining'));

// The home page uses the layout's default title (no template suffix).
const title = 'Harvest Table | Farm-to-Table Restaurant in Lodi, CA';
const description =
  'Seasonal farm-to-table dining in downtown Lodi, California. Every ingredient sourced from farms within 60 miles, and every farm named on the menu. Dinner Tuesday to Saturday, brunch Sunday.';

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: pageUrl('/') },
  openGraph: pageOpenGraph({ title, description, path: '/' }),
};

export default function HomePage() {
  return (
    <>
      <section aria-labelledby="hero-heading" className="opening">
        <OpeningVideo />
        <div className="opening-words">
          <h1 id="hero-heading" className="font-display text-[4rem] font-semibold leading-[0.92] text-linen sm:text-8xl lg:text-[8.5rem]">
            Pull up a chair
          </h1>
          <p className="mx-auto mt-5 max-w-lg font-sans text-lg leading-relaxed text-linen md:text-xl">
            Dinner in downtown Lodi, Tuesday to Saturday, and brunch on Sunday. The menu changes when the fields do.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/reservations" tone="dark">Reserve a table</ButtonLink>
            <ButtonLink href="/menu" variant="outline" tone="dark">See the menu</ButtonLink>
          </div>
        </div>
      </section>
      <div className="follow">
        <LongTable />
      </div>
      <MenuPreview />
      <Farmers />
      <ReservationSection />
      <TheSpace />
      <PrivateDining />
      <VisitStrip />
    </>
  );
}
