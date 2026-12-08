import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

import { weddingData } from "@/config/weddingData";

import { JaaliOverlay, Reveal, SectionHeading } from "./ornaments";

const controlClass =
  "inline-flex size-12 items-center justify-center rounded-full border border-gold/60 bg-deep/70 text-champagne transition-colors hover:bg-gold hover:text-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold";

/** Section 07 — The Royal Gallery, with a full-screen lightbox. */
export function RoyalGallery() {
  const photos = weddingData.gallery;
  const [active, setActive] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);

  const step = useCallback(
    (delta: number) =>
      setActive((i) => (i === null ? i : (i + delta + photos.length) % photos.length)),
    [photos.length],
  );
  const close = useCallback(() => setActive(null), []);

  const isOpen = active !== null;
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    const previous = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = previous;
      openerRef.current?.focus();
    };
  }, [isOpen, close, step]);

  if (photos.length === 0) return null;
  const current = active === null ? undefined : photos[active];

  return (
    <section
      id="gallery"
      className="relative overflow-hidden bg-deep px-4 py-20 text-champagne sm:px-6 sm:py-28"
    >
      <JaaliOverlay />
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading eyebrow="Moments & Memories" title="The Royal Gallery" tone="dark" />

        <ul className="mt-14 columns-2 gap-3 sm:gap-4 lg:columns-3">
          {photos.map((photo, index) => (
            <li key={photo.src + index} className="mb-3 break-inside-avoid sm:mb-4">
              <Reveal delay={(index % 3) * 0.06}>
                <button
                  type="button"
                  aria-label={`Open photograph: ${photo.caption}`}
                  onClick={(e) => {
                    openerRef.current = e.currentTarget;
                    setActive(index);
                  }}
                  className="group relative block w-full overflow-hidden border border-gold/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    width={photo.width}
                    height={photo.height}
                    loading="lazy"
                    decoding="async"
                    className="h-auto w-full transition-transform duration-[1200ms] ease-out group-hover:scale-105 motion-reduce:transition-none"
                  />
                  <span className="pointer-events-none absolute inset-0 bg-linear-to-t from-deep/70 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100" />
                  <span className="pointer-events-none absolute inset-x-3 bottom-3 text-left font-serif text-base italic text-champagne opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
                    {photo.caption}
                  </span>
                </button>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>

      <AnimatePresence>
        {current && active !== null ? (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Photograph viewer"
            className="fixed inset-0 z-[60] flex flex-col bg-deep/95 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={close}
          >
            <div className="flex items-center justify-between px-4 py-4 sm:px-6">
              <p className="text-[0.68rem] uppercase tracking-[0.35em] text-champagne/80">
                {active + 1} / {photos.length}
              </p>
              <button
                ref={closeRef}
                type="button"
                aria-label="Close photograph"
                className={controlClass}
                onClick={close}
              >
                <X className="size-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20">
              <AnimatePresence mode="wait">
                <motion.img
                  key={active}
                  src={current.src}
                  alt={current.alt}
                  width={current.width}
                  height={current.height}
                  className="max-h-full w-auto max-w-full border border-gold/50 object-contain shadow-2xl"
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.3}
                  onDragEnd={(_, info) => {
                    if (info.offset.x < -60) step(1);
                    else if (info.offset.x > 60) step(-1);
                  }}
                  onClick={(e) => e.stopPropagation()}
                />
              </AnimatePresence>
            </div>

            <div
              className="flex items-center justify-between gap-4 px-4 py-5 sm:px-6"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                aria-label="Previous photograph"
                className={controlClass}
                onClick={() => step(-1)}
              >
                <ChevronLeft className="size-5" aria-hidden="true" />
              </button>
              <p className="min-w-0 text-center font-serif text-lg italic text-champagne">
                {current.caption}
              </p>
              <button
                type="button"
                aria-label="Next photograph"
                className={controlClass}
                onClick={() => step(1)}
              >
                <ChevronRight className="size-5" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
