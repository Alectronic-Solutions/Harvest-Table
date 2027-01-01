"use client"

// One job: show every farm we buy from. Core partners get full alternating
// portrait features with their story and the dishes they supply; the rest
// are compact rows. Each farm has an anchor id so menu items can link here.

import Image from "next/image"
import Link from "next/link"
import { asset } from "@/lib/basePath"
import { useRef } from "react"
import { FARMERS, FEATURED_FARMERS, PARTNER_FARMERS, type Farmer } from "@/data/farmers"
import { dishesFromFarm } from "@/data/menu"
import SetTable from "@/components/table/SetTable"
import { ButtonLink } from "@/components/ui/Button"
import css from '@/components/sections/alive.module.css'

function DishesFromFarm({ farmId }: { farmId: string }) {
  const dishes = dishesFromFarm(farmId)
  if (!dishes.length) return null
  return (
    <div className="mt-4 text-left font-sans text-sm text-fog-dark md:flex md:flex-wrap md:items-baseline md:gap-x-2">
      <p className="font-sans text-base font-medium">On the menu:</p>
      <ul className="flex flex-col md:flex-row md:flex-wrap md:gap-x-1">
        {dishes.map((d, i) => (
          <li key={d.name}>
            <Link href={`/menu/#${d.sectionId}`} className="inline-flex min-h-12 items-center text-forest underline decoration-fog/40 underline-offset-4 hover:decoration-forest md:min-h-0">
              {d.name}
            </Link>
            {i < dishes.length - 1 && <span className="hidden md:inline">,</span>}
          </li>
        ))}
      </ul>
    </div>
  )
}

function FeaturedFarmerCard({ farmer, index }: { farmer: Farmer; index: number }) {
  const imageLeft = index % 2 === 0
  const ref = useRef<HTMLDivElement>(null)

  return (
    <article
      ref={ref}
      id={farmer.id}
      aria-labelledby={`${farmer.id}-name`}
      className="grid grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-16"
    >
      {/* Image column */}
      <div className={`relative aspect-[4/5] overflow-hidden md:aspect-[3/4] ${imageLeft ? "" : "md:order-2"}`}>
        <div className={`${css.frame} absolute inset-0`}>
          <Image
            src={asset(farmer.image ?? "")}
            alt={`${farmer.name} of ${farmer.farm} in ${farmer.location}`}
            fill
            className="object-cover object-top"
            sizes="(min-width: 1024px) 720px, (min-width: 768px) 70vw, 145vw"
          />
        </div>
      </div>

      {/* Content column */}
      <div className={`text-left ${imageLeft ? "" : "md:order-1"}`}>
        <h2 id={`${farmer.id}-name`} className="font-display text-4xl font-semibold leading-tight text-forest">
          {farmer.farm}
        </h2>
        <p className="mt-1 font-sans text-base text-fog-dark">{farmer.name}</p>

        <p className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 font-sans text-sm text-fog-dark">
          {farmer.location}, {farmer.distanceMiles} miles away. With us since {farmer.partnerSince}.
        </p>
        <span className={`${css.road} mt-4 max-w-md`} style={{ '--miles': farmer.distanceMiles } as React.CSSProperties} aria-hidden="true"><i /><b /></span>

        <p className="mt-6 max-w-md text-left font-sans text-base leading-relaxed text-fog-dark">
          {farmer.story}
        </p>

        <div className="mt-6">
          <h3 className="font-sans text-base font-medium text-fog-dark">What they grow</h3>
          <p className="mt-1 font-sans text-base text-ink">{farmer.grows.join(", ")}</p>
        </div>

        <DishesFromFarm farmId={farmer.id} />
      </div>
    </article>
  )
}

function PartnerRow({ farmer }: { farmer: Farmer }) {
  return (
    <li id={farmer.id} className="scroll-mt-28 border-b border-fog/15 py-6 text-left">
      <div className="flex flex-col items-start gap-x-4 gap-y-1 md:flex-row md:flex-wrap md:items-baseline md:justify-between">
        <h3 className="font-display text-2xl font-semibold leading-tight text-forest">{farmer.farm}</h3>
        <p className="font-sans text-base font-medium text-fog-dark">
          {farmer.location}, {farmer.distanceMiles} mi
        </p>
      </div>
      <p className="mt-1 font-sans text-sm text-fog-dark">
        {farmer.name}, {farmer.grows.join(", ")}
      </p>
      <p className="mt-2 max-w-prose text-left font-sans text-base leading-relaxed text-fog-dark">{farmer.story}</p>
      <DishesFromFarm farmId={farmer.id} />
    </li>
  )
}

export default function FarmersClient() {
  const averageMiles = Math.round(FARMERS.reduce((sum, f) => sum + f.distanceMiles, 0) / FARMERS.length)

  return (
    <>
      <SetTable title="Who grows your dinner" scene="farmers">
        <p>
          We buy from {FARMERS.length} farms, ranches and makers, all within 60 miles of our
          kitchen. The average delivery travels {averageMiles} miles.
        </p>
      </SetTable>

      <section aria-label="Core partners" className="bg-linen px-5 py-16 md:px-8 md:py-24">
        <div className="mx-auto max-w-5xl">
          <div className="mb-10 flex items-center gap-6 md:mb-16">
            <p className="font-sans text-base font-medium text-fog-dark sm:whitespace-nowrap">
              The {FEATURED_FARMERS.length} farms we work with most closely
            </p>
            <div className="h-px flex-1 bg-fog/20" />
          </div>

          <div className="space-y-20 md:space-y-28">
            {FEATURED_FARMERS.map((farmer, i) => (
              <FeaturedFarmerCard key={farmer.id} farmer={farmer} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* PART 3: Additional partners */}
      <section aria-labelledby="partners-heading" className="bg-paper px-5 py-16 md:px-8 md:py-20">
        <div className="mx-auto max-w-5xl">
          <h2 id="partners-heading" className="font-display text-4xl font-semibold text-forest">
            Also on the menu
          </h2>
          <p className="mt-3 max-w-xl font-sans text-base text-fog-dark">
            The ranchers, cheesemakers, beekeepers, and winemakers behind the rest of the plate.
          </p>
          <ul className="mt-8 grid grid-cols-1 gap-x-12 md:grid-cols-2">
            {PARTNER_FARMERS.map((farmer) => (
              <PartnerRow key={farmer.id} farmer={farmer} />
            ))}
          </ul>
        </div>
      </section>

      {/* PART 4: Commitment statement */}
      <section className="bg-forest px-5 py-16 text-center md:px-8 md:py-20">
        <div
        >
          <h2 className="mx-auto max-w-2xl font-display text-4xl font-normal leading-snug text-linen">
            We visit every farm before we put it on the menu. No exceptions.
          </h2>
          <p className="mx-auto mt-4 max-w-lg font-sans text-base leading-relaxed text-linen/75">
            If you want to know where a specific ingredient comes from, ask your server. They will
            know the answer.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <ButtonLink href="/menu" tone="dark">See the Menu</ButtonLink>
            <ButtonLink href="/contact/?inquiry=farm-partnership" variant="outline" tone="dark">
              Become a Farm Partner
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  )
}
