import { motion, useScroll, useTransform } from "framer-motion";
import { MapPin, Navigation } from "lucide-react";
import { useRef } from "react";

import { weddingData } from "@/config/weddingData";
import { buildMapsUrl } from "@/lib/wedding";

import { Divider, JaaliOverlay, Reveal, royalButtonClass } from "./ornaments";

/** Section 05 — The Royal Palace. */
export function RoyalPalace() {
  const { venue } = weddingData;
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-7%", "7%"]);

  return (
    <section id="palace" className="relative bg-deep text-champagne">
      <div ref={ref} className="relative h-[68svh] min-h-[26rem] overflow-hidden">
        <motion.img
          src={venue.image.src}
          alt={venue.image.alt}
          width={venue.image.width}
          height={venue.image.height}
          loading="lazy"
          decoding="async"
          style={{ y }}
          className="absolute inset-x-0 -top-[8%] h-[116%] w-full object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-b from-deep/50 via-transparent to-deep" />
        <div className="absolute inset-x-0 bottom-0 px-4 pb-10 text-center sm:pb-14">
          <Reveal>
            <p className="text-[0.68rem] font-medium uppercase tracking-[0.42em] text-champagne/85">
              The Royal Palace
            </p>
            <h2 className="mt-4 font-display text-3xl uppercase leading-tight tracking-[0.14em] text-gold sm:text-5xl">
              {venue.name}
            </h2>
          </Reveal>
        </div>
      </div>

      <div className="relative overflow-hidden px-4 pb-20 pt-6 sm:px-6 sm:pb-28">
        <JaaliOverlay />
        <Reveal className="relative mx-auto max-w-3xl text-center">
          <Divider />
          <p className="mt-8 font-serif text-2xl italic leading-relaxed text-champagne sm:text-[1.7rem]">
            {venue.description}
          </p>

          <address className="mt-8 flex items-start justify-center gap-2 text-sm not-italic leading-6 text-champagne/85">
            <MapPin className="mt-1 size-4 shrink-0 text-gold" aria-hidden="true" />
            <span>{venue.address}</span>
          </address>

          <dl className="mt-10 grid gap-px border border-gold/40 bg-gold/40 sm:grid-cols-2">
            <div className="bg-emerald px-6 py-7">
              <dt className="text-[0.62rem] font-medium uppercase tracking-[0.35em] text-gold">
                Ceremony
              </dt>
              <dd className="mt-2 font-serif text-xl">{venue.ceremonyLocation}</dd>
            </div>
            <div className="bg-emerald px-6 py-7">
              <dt className="text-[0.62rem] font-medium uppercase tracking-[0.35em] text-gold">
                Reception
              </dt>
              <dd className="mt-2 font-serif text-xl">{venue.receptionLocation}</dd>
            </div>
          </dl>

          <a
            href={buildMapsUrl(venue.mapsDestination)}
            target="_blank"
            rel="noopener noreferrer"
            className={`${royalButtonClass("gold")} mt-10`}
          >
            <Navigation className="size-4" aria-hidden="true" />
            Get Directions
          </a>
        </Reveal>
      </div>
    </section>
  );
}
