import { weddingData } from "@/config/weddingData";
import { formatLongDate } from "@/lib/wedding";

import { Divider, JaaliOverlay, Monogram, OrnateFrame, Reveal } from "./ornaments";

/** Section 09 — The Royal Farewell. */
export function Farewell() {
  const { couple, families, invitation, photos, weddingDateTime, timeZone, credit } = weddingData;

  return (
    <footer id="farewell" className="relative overflow-hidden bg-emerald text-champagne">
      <JaaliOverlay />
      <div className="relative px-4 pt-20 sm:px-6 sm:pt-28">
        <Reveal className="mx-auto max-w-3xl">
          <OrnateFrame innerClassName="px-6 py-14 text-center sm:px-14 sm:py-20">
            <Monogram
              bride={couple.initials.bride}
              groom={couple.initials.groom}
              className="mx-auto size-28 sm:size-32"
            />
            <h2 className="text-gold-shimmer mt-9 font-display text-2xl uppercase leading-snug tracking-[0.14em] sm:text-[2rem]">
              {invitation.farewellLine}
            </h2>
            <Divider className="mt-7" />
            <p className="mx-auto mt-7 max-w-lg font-serif text-xl leading-relaxed text-champagne/90">
              {invitation.farewellMessage}
            </p>
            <p className="mt-8 text-[0.68rem] font-medium uppercase tracking-[0.42em] text-gold">
              {formatLongDate(weddingDateTime, timeZone)}
            </p>
            <p className="mt-9 font-serif text-3xl italic text-champagne sm:text-4xl">
              {families.signature}
            </p>
          </OrnateFrame>
        </Reveal>
      </div>

      <img
        src={photos.farewell.src}
        alt={photos.farewell.alt}
        width={photos.farewell.width}
        height={photos.farewell.height}
        loading="lazy"
        decoding="async"
        className="mask-fade-edges relative mx-auto mt-6 aspect-[16/9] w-full max-w-4xl object-cover mix-blend-lighten"
      />

      <p className="relative border-t border-gold/25 px-4 pb-20 pt-6 text-center sm:pb-6 text-[0.62rem] uppercase tracking-[0.35em] text-champagne/60">
        {credit}
      </p>
    </footer>
  );
}
