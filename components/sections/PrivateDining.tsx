// One job: private dining. Photo on one side, the facts on the other.
import Image from 'next/image';
import css from './alive.module.css';
import { asset } from '@/lib/basePath';
import { ButtonLink } from '@/components/ui/Button';

export default function PrivateDining() {
  return (
    <section aria-labelledby="private-heading" className="bg-forest text-linen md:grid md:grid-cols-2">
      <div className={`${css.frame} relative aspect-[4/3] md:aspect-auto md:min-h-[38rem]`}>
        <Image src={asset('/images/back-room.webp')} alt="A long wooden table set for a candlelit dinner" fill className="object-cover" sizes="(min-width: 768px) 50vw, 100vw" />
      </div>
      <div className="flex flex-col justify-center px-5 py-14 md:px-14 md:py-20">
        <h2 id="private-heading" className="font-display text-5xl font-semibold leading-none md:text-7xl">The back room is yours for the night</h2>
        <p className="mt-6 max-w-md font-sans text-base leading-relaxed text-linen/90 md:text-lg">
          Up to 24 guests, your own server and a choice of three menus. For something bigger, take the whole restaurant.
        </p>
        <ButtonLink href="/contact/?inquiry=private-dining" tone="dark" className="mt-8 self-start">Ask about private dining</ButtonLink>
      </div>
    </section>
  );
}
