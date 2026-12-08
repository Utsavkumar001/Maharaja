import { weddingData } from "@/config/weddingData";

import { ArchPortrait, Divider, JaaliOverlay, Reveal, SectionHeading } from "./ornaments";

function Person({
  role,
  name,
  intro,
  image,
  delay,
}: {
  role: string;
  name: string;
  intro: string;
  image: (typeof weddingData)["photos"]["bride"];
  delay: number;
}) {
  return (
    <Reveal delay={delay} className="mx-auto w-full max-w-sm text-center">
      <ArchPortrait image={image} sizes="(min-width: 768px) 24rem, 80vw" className="mx-auto w-4/5" />
      <p className="mt-7 text-[0.62rem] font-medium uppercase tracking-[0.42em] text-champagne/70">
        {role}
      </p>
      <h3 className="mt-2 font-serif text-4xl text-gold">{name}</h3>
      <p className="mt-4 text-sm font-light leading-7 text-champagne/85">{intro}</p>
    </Reveal>
  );
}

/** Section 03 — The Royal Couple. */
export function RoyalCouple() {
  const { couple, photos } = weddingData;
  const [firstLine, ...rest] = couple.story;

  return (
    <section
      id="couple"
      className="relative overflow-hidden bg-emerald px-4 py-20 text-champagne sm:px-6 sm:py-28"
    >
      <JaaliOverlay />
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading eyebrow="An Introduction" title="The Royal Couple" tone="dark" />

        <div className="mt-14 grid items-center gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-20">
          <Reveal>
            <ArchPortrait
              image={photos.couple}
              sizes="(min-width: 1024px) 28rem, 90vw"
              className="mx-auto aspect-[4/5] w-full max-w-md"
            />
          </Reveal>

          <Reveal delay={0.1} className="text-center lg:text-left">
            <p className="text-[0.68rem] font-medium uppercase tracking-[0.42em] text-champagne/70">
              Their Story
            </p>
            {firstLine ? (
              <p className="mt-6 font-serif text-[1.7rem] italic leading-snug text-gold sm:text-4xl">
                “{firstLine}”
              </p>
            ) : null}
            <Divider className="mt-8 lg:mx-0" />
            <div className="mt-8 space-y-5 font-serif text-xl leading-relaxed text-champagne/90">
              {rest.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="mt-20 grid gap-16 md:grid-cols-2 md:gap-10">
          <Person
            role="The Bride"
            name={couple.brideFullName}
            intro={couple.brideIntro}
            image={photos.bride}
            delay={0}
          />
          <Person
            role="The Groom"
            name={couple.groomFullName}
            intro={couple.groomIntro}
            image={photos.groom}
            delay={0.12}
          />
        </div>
      </div>
    </section>
  );
}
