
import { motion } from "framer-motion";
import { useState } from "react";

import { weddingData } from "@/config/weddingData";

import { Divider, Monogram, royalButtonClass } from "./ornaments";

const DOOR_EASE = [0.7, 0, 0.2, 1] as const;

function DoorLeaf({
  side,
  opening,
}: {
  side: "left" | "right";
  opening: boolean;
}) {
  const { door } = weddingData.photos;
  const left = side === "left";

  return (
    <motion.div
      className="relative h-full w-1/2 overflow-hidden bg-deep"
      style={{
        transformOrigin: left ? "left center" : "right center",
        transformStyle: "preserve-3d",
        willChange: "transform",
      }}
      initial={false}
      animate={{
        rotateY: opening ? (left ? -102 : 102) : 0,
      }}
      transition={{
        duration: 1.5,
        delay: 0.1,
        ease: DOOR_EASE,
      }}
    >
      <img
        src={door.src}
        alt=""
        width={door.width}
        height={door.height}
        fetchPriority="high"
        decoding="async"
        className={`size-full object-cover ${
          left ? "" : "-scale-x-100"
        }`}
      />

      <div
        className={`absolute inset-0 ${
          left ? "bg-linear-to-r" : "bg-linear-to-l"
        } from-deep/55 via-transparent to-deep/25`}
      />

      <div className="absolute inset-0 bg-linear-to-b from-deep/35 via-transparent to-deep/45" />

      <div className="pointer-events-none absolute inset-2 border border-gold/45 sm:inset-3" />

      <div
        className={`absolute inset-y-0 w-px bg-gold/60 ${
          left ? "right-0" : "left-0"
        }`}
      />
    </motion.div>
  );
}

/**
 * Section 01 — The Royal Entrance.
 * The invitation is revealed only after the palace doors finish opening.
 */
export function RoyalEntrance({
  onEnter,
}: {
  onEnter: () => void;
}) {
  const [phase, setPhase] = useState<"closed" | "opening" | "gone">(
    "closed"
  );

  const { couple, invitation } = weddingData;
  const opening = phase !== "closed";

  if (phase === "gone") return null;

  const finishOpening = () => {
    if (phase !== "opening") return;

    setPhase("gone");

    // Reveal the invitation only after the entrance has finished.
    onEnter();
  };

  return (
    <motion.section
      aria-label="The Royal Entrance"
      className="fixed inset-0 z-50 overflow-hidden"
      style={{
        pointerEvents: opening ? "none" : "auto",
        perspective: "1800px",
      }}
      initial={false}
      animate={{
        opacity: opening ? 0 : 1,
      }}
      transition={{
        duration: 0.55,
        delay: opening ? 1.05 : 0,
        ease: "easeOut",
      }}
      onAnimationComplete={finishOpening}
    >
      {/* Lamp light behind the doors */}
      <motion.div
        aria-hidden="true"
        className="entrance-glow absolute inset-0"
        initial={false}
        animate={{
          opacity: opening ? 1 : 0,
        }}
        transition={{
          duration: 0.8,
          delay: 0.1,
        }}
      />

      {/* Palace doors */}
      <div className="absolute inset-0 flex">
        <DoorLeaf side="left" opening={opening} />
        <DoorLeaf side="right" opening={opening} />
      </div>

      {/* Entrance title and controls */}
      <motion.div
        className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
        initial={false}
        animate={{
          opacity: opening ? 0 : 1,
          scale: opening ? 0.96 : 1,
        }}
        transition={{
          duration: 0.35,
          ease: "easeOut",
        }}
      >
        <div
          aria-hidden="true"
          className="entrance-scrim absolute inset-0"
        />

        <div className="relative flex w-full max-w-md flex-col items-center">
          <p className="text-[0.62rem] font-medium uppercase tracking-[0.5em] text-champagne/80">
            The Wedding of
          </p>

          <div className="relative mt-6 rounded-full bg-deep/90 p-2 shadow-2xl ring-1 ring-gold/50">
            <Monogram
              bride={couple.initials.bride}
              groom={couple.initials.groom}
              className="relative size-36 sm:size-44"
            />
          </div>

          <h1 className="text-gold-shimmer mt-8 font-display text-2xl uppercase leading-snug tracking-[0.2em] sm:text-3xl">
            {invitation.entranceLine}
          </h1>

          <Divider className="mt-5" />

          <p className="mt-5 font-serif text-2xl italic text-champagne sm:text-3xl">
            {couple.brideName}{" "}
            <span className="text-gold">&amp;</span>{" "}
            {couple.groomName}
          </p>

          <button
            type="button"
            disabled={opening}
            className={`${royalButtonClass("gold")} mt-9 ${
              opening ? "cursor-wait" : ""
            }`}
            onClick={() => {
              if (phase !== "closed") return;
              setPhase("opening");
            }}
          >
            {invitation.entranceButton}
          </button>
        </div>
      </motion.div>
    </motion.section>
  );
}
