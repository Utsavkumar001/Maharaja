import { CalendarDays, Clock, MapPin } from "lucide-react";

import { weddingData } from "@/config/weddingData";
import { getCalendarDateParts, isEventVisible } from "@/lib/wedding";

import { Reveal, SectionHeading } from "./ornaments";

const NUMERALS = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];

/** Section 04 — The Celebrations. */
export function Celebrations() {
  const events = weddingData.events.filter(isEventVisible);
  if (events.length === 0) return null;

  return (
    <section id="celebrations" className="bg-ivory px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="The Royal Itinerary" title="The Celebrations" />

        <ol className="mt-16 space-y-20 sm:space-y-28">
          {events.map((event, index) => {
            const date = getCalendarDateParts(event.date);
            const flip = index % 2 === 1;
            return (
              <li key={event.id}>
                <article className="grid items-center gap-8 md:grid-cols-2 md:gap-14">
                  <Reveal className={flip ? "md:order-2" : ""}>
                    <div className="border border-gold/70 bg-parchment p-2 shadow-xl shadow-emerald/10 sm:p-3">
                      <img
                        src={event.image.src}
                        alt={event.image.alt}
                        width={event.image.width}
                        height={event.image.height}
                        loading="lazy"
                        decoding="async"
                        className="aspect-[4/3] w-full border border-gold/40 object-cover"
                      />
                    </div>
                  </Reveal>

                  <Reveal delay={0.1} className="text-center md:text-left">
                    <p className="font-display text-4xl text-gold" aria-hidden="true">
                      {NUMERALS[index] ?? index + 1}
                    </p>
                    <h3 className="mt-3 font-display text-2xl uppercase tracking-[0.16em] text-emerald sm:text-3xl">
                      {event.title}
                    </h3>
                    <p className="mt-4 font-serif text-xl italic leading-relaxed text-charcoal/85">
                      {event.description}
                    </p>

                    <dl className="mx-auto mt-7 grid max-w-sm gap-3 border-t border-gold/50 pt-6 text-left text-sm text-charcoal md:mx-0">
                      <div className="grid grid-cols-[1.25rem_minmax(0,1fr)] items-start gap-3">
                        <CalendarDays className="mt-0.5 size-4 text-gold-deep" aria-hidden="true" />
                        <div>
                          <dt className="sr-only">Date</dt>
                          <dd>
                            <span className="font-medium">{date.weekday}</span>, {date.day}{" "}
                            {date.month} {date.year}
                          </dd>
                        </div>
                      </div>
                      {event.time ? (
                        <div className="grid grid-cols-[1.25rem_minmax(0,1fr)] items-start gap-3">
                          <Clock className="mt-0.5 size-4 text-gold-deep" aria-hidden="true" />
                          <div>
                            <dt className="sr-only">Time</dt>
                            <dd>{event.time}</dd>
                          </div>
                        </div>
                      ) : null}
                      <div className="grid grid-cols-[1.25rem_minmax(0,1fr)] items-start gap-3">
                        <MapPin className="mt-0.5 size-4 text-gold-deep" aria-hidden="true" />
                        <div>
                          <dt className="sr-only">Venue</dt>
                          <dd>{event.venue}</dd>
                        </div>
                      </div>
                    </dl>
                  </Reveal>
                </article>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
