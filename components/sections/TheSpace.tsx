// One job: show the room. One big photo and four smaller ones, uncropped by effects.
import Image from 'next/image';
import css from './alive.module.css';
import { asset } from '@/lib/basePath';

const PHOTOS = [
  { src: 'space-wide', alt: 'A warmly lit dining nook with hanging lanterns and string decor', box: 'col-span-2 aspect-[16/10] md:col-span-7 md:row-span-2 md:aspect-auto', sizes: '(min-width: 768px) 58vw, 100vw' },
  { src: 'space-detail-1', alt: 'A candlelit table set with wine glasses at dusk', box: 'col-span-2 aspect-[16/9] md:col-span-5', sizes: '(min-width: 768px) 42vw, 100vw' },
  { src: 'space-detail-2', alt: 'Old-vine Zinfandel poured into a glass at a candlelit table', box: 'aspect-square md:col-span-3 md:aspect-auto', sizes: '(min-width: 768px) 25vw, 50vw' },
  { src: 'space-detail-3', alt: 'A single taper candle beside a vase of flowering branches', box: 'aspect-square md:col-span-2 md:aspect-auto md:min-h-[15rem]', sizes: '(min-width: 768px) 17vw, 50vw' },
];

export default function TheSpace() {
  return (
    <section aria-labelledby="room-heading" className="bg-linen py-16 md:py-28">
      <div className="mx-auto max-w-content px-5 md:px-8">
        <div className="mb-10 grid gap-x-12 gap-y-4 md:mb-14 md:grid-cols-2 md:items-end">
          <h2 id="room-heading" className="font-display text-5xl font-semibold leading-none text-forest md:text-7xl">The real table seats forty</h2>
          <p className="max-w-md font-sans text-base leading-relaxed text-fog-dark md:text-lg">
            Daylight for brunch, candles after dark, and no music loud enough to interrupt a conversation.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-12">
          {PHOTOS.map((p, i) => (
            <div key={p.src} className={`${css.dusk} relative overflow-hidden ${p.box}`} style={{ '--i': i } as React.CSSProperties}>
              <Image src={asset(`/images/${p.src}.webp`)} alt={p.alt} fill className="object-cover" sizes={p.sizes} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
