import { weddingData } from "@/config/weddingData";
import { getDateParts } from "@/lib/wedding";

import { Divider, Monogram, OrnateFrame, Reveal } from "./ornaments";

/** Section 02 — The Royal Announcement. */
export function Announcement() {
  const { couple, families, invitation, weddingDateTime, timeZone } = weddingData;
  const date = getDateParts(weddingDateTime, timeZone);

  return (
    <section
      id="announcement"
      aria-labelledby="announcement-title"
      className="bg-parchment-texture px-4 py-16 sm:px-6 sm:py-24"
    >
      <Reveal className="mx-auto max-w-3xl">
        <OrnateFrame innerClassName="px-6 py-14 text-center sm:px-16 sm:py-20">
          <p className="font-serif text-lg text-gold-deep">{invitation.blessing}</p>
          <Monogram
            bride={couple.initials.bride}
            groom={couple.initials.groom}
            className="mx-auto mt-6 size-20 text-gold-deep sm:size-24"
          />
          <p className="mt-8 text-[0.68rem] font-medium uppercase tracking-[0.42em] text-emerald">
            {invitation.opening}
          </p>

          <p className="mx-auto mt-8 max-w-md font-serif text-xl leading-relaxed text-charcoal">
            {invitation.message}
          </p>

          <Divider className="mt-9 text-gold-deep" />

          <h2 id="announcement-title" className="mt-9 font-serif text-emerald">
            <span className="block text-[3.4rem] font-medium leading-none sm:text-7xl">
              {couple.brideName}
            </span>
            <span className="my-2 block text-3xl italic text-gold-deep sm:text-4xl">&amp;</span>
            <span className="block text-[3.4rem] font-medium leading-none sm:text-7xl">
              {couple.groomName}
            </span>
          </h2>

          <div className="mt-8 grid gap-4 text-sm sm:grid-cols-2">
            <p>
              <span className="block text-[0.62rem] uppercase tracking-[0.3em] text-gold-deep">
                {families.brideFamilyLine}
              </span>
              <span className="mt-1 block font-serif text-lg text-charcoal">
                {families.brideParents}
              </span>
            </p>
            <p>
              <span className="block text-[0.62rem] uppercase tracking-[0.3em] text-gold-deep">
                {families.groomFamilyLine}
              </span>
              <span className="mt-1 block font-serif text-lg text-charcoal">
                {families.groomParents}
              </span>
            </p>
          </div>

          <Divider className="mt-9 text-gold-deep" />

          <div className="mt-9 flex items-center justify-center gap-5 font-display uppercase text-emerald sm:gap-8">
            <span className="w-24 border-y border-gold/60 py-2 text-right text-xs tracking-[0.25em] sm:w-32 sm:text-sm">
              {date.weekday}
            </span>
            <span className="text-5xl leading-none sm:text-6xl">{date.day}</span>
            <span className="w-24 border-y border-gold/60 py-2 text-left text-xs tracking-[0.25em] sm:w-32 sm:text-sm">
              {date.month}
            </span>
          </div>
          <p className="mt-3 font-display text-lg tracking-[0.4em] text-gold-deep">{date.year}</p>
        </OrnateFrame>
      </Reveal>
    </section>
  );
}
