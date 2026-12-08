import { useEffect, useState } from "react";

import { weddingData } from "@/config/weddingData";
import { formatLongDate, getCountdown, type Countdown as CountdownValue } from "@/lib/wedding";

import { Reveal, SectionHeading } from "./ornaments";

const CIRCUMFERENCE = 2 * Math.PI * 44;

function Dial({ value, label, max }: { value: number | null; label: string; max: number }) {
  const progress = value === null ? 0 : Math.min(value / max, 1);
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[10.5rem]">
      <svg viewBox="0 0 120 120" aria-hidden="true" className="size-full -rotate-90 text-gold-deep">
        <circle cx="60" cy="60" r="58" fill="none" stroke="currentColor" strokeWidth="0.8" />
        <circle
          cx="60"
          cy="60"
          r="52"
          fill="none"
          stroke="currentColor"
          strokeWidth="4"
          strokeDasharray="0.8 4.645"
          opacity="0.7"
        />
        <circle
          cx="60"
          cy="60"
          r="44"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.6"
          opacity="0.4"
        />
        <circle
          cx="60"
          cy="60"
          r="44"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={CIRCUMFERENCE * (1 - progress)}
          className="transition-[stroke-dashoffset] duration-700 ease-out motion-reduce:transition-none"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-serif text-[2.6rem] font-medium leading-none tabular-nums text-emerald sm:text-5xl">
          {value === null ? "–" : String(value).padStart(2, "0")}
        </span>
        <span className="mt-1.5 text-[0.58rem] font-medium uppercase tracking-[0.3em] text-gold-deep">
          {label}
        </span>
      </div>
    </div>
  );
}

/** Section 06 — The Wedding Countdown. Ticks only in the browser, from the configured date. */
export function Countdown() {
  const { weddingDateTime, timeZone, couple } = weddingData;
  const [value, setValue] = useState<CountdownValue | null>(null);

  useEffect(() => {
    const target = new Date(weddingDateTime);
    const tick = () => setValue(getCountdown(target, new Date()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [weddingDateTime]);

  const longDate = formatLongDate(weddingDateTime, timeZone);

  return (
    <section id="countdown" className="bg-parchment-texture px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-4xl text-center">
        <SectionHeading
          eyebrow={value?.isPast ? "The Day Has Come" : "Until the Wedding"}
          title="The Wedding Countdown"
        />

        <Reveal className="mt-10">
          <p className="font-serif text-3xl italic text-emerald sm:text-4xl">{longDate}</p>
        </Reveal>

        {value?.isPast ? (
          <Reveal className="mx-auto mt-10 max-w-xl border-y border-gold/60 py-10">
            <p className="font-display text-xl uppercase tracking-[0.18em] text-emerald">
              The celebration has begun
            </p>
            <p className="mt-4 font-serif text-xl leading-relaxed text-charcoal/85">
              {value.daysSince > 0
                ? `${couple.brideName} and ${couple.groomName} have been married for ${value.daysSince} ${value.daysSince === 1 ? "day" : "days"}. Thank you for your love and blessings.`
                : `${couple.brideName} and ${couple.groomName} are celebrating their wedding day. Thank you for your love and blessings.`}
            </p>
          </Reveal>
        ) : (
          <Reveal
            className="mt-12 grid grid-cols-2 gap-5 sm:grid-cols-4 sm:gap-6"
            delay={0.1}
          >
            <div role="timer" aria-label="Time until the wedding" className="contents">
              <Dial value={value?.days ?? null} label="Days" max={365} />
              <Dial value={value?.hours ?? null} label="Hours" max={24} />
              <Dial value={value?.minutes ?? null} label="Minutes" max={60} />
              <Dial value={value?.seconds ?? null} label="Seconds" max={60} />
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
