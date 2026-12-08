import { createFileRoute } from "@tanstack/react-router";
import { MotionConfig } from "framer-motion";
import { useEffect, useState } from "react";

import { Announcement } from "@/components/maharaja/Announcement";
import { Celebrations } from "@/components/maharaja/Celebrations";
import { Countdown } from "@/components/maharaja/Countdown";
import { Farewell } from "@/components/maharaja/Farewell";
import { MusicPlayer } from "@/components/maharaja/MusicPlayer";
import { ArchDefs } from "@/components/maharaja/ornaments";
import { RoyalCouple } from "@/components/maharaja/RoyalCouple";
import { RoyalEntrance } from "@/components/maharaja/RoyalEntrance";
import { RoyalGallery } from "@/components/maharaja/RoyalGallery";
import { RoyalPalace } from "@/components/maharaja/RoyalPalace";
import { RoyalRsvp } from "@/components/maharaja/RoyalRsvp";
import { weddingData } from "@/config/weddingData";
import { formatLongDate } from "@/lib/wedding";

const { couple, weddingDateTime, timeZone, venue } = weddingData;
const pageTitle = `${couple.brideName} & ${couple.groomName} — A Royal Wedding Invitation`;
const pageDescription = `Together with their families, ${couple.brideName} and ${couple.groomName} invite you to their wedding on ${formatLongDate(weddingDateTime, timeZone)} at ${venue.name}.`;

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: pageTitle },
      { name: "description", content: pageDescription },
      { property: "og:title", content: pageTitle },
      { property: "og:description", content: pageDescription },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [entered, setEntered] = useState(false);

  // The invitation stays behind the palace doors until the guest enters.
  useEffect(() => {
    if (entered) return;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = previous;
    };
  }, [entered]);

  return (
    <MotionConfig reducedMotion="user">
      <ArchDefs />
      <RoyalEntrance onEnter={() => setEntered(true)} />
      <main inert={!entered}>
        <Announcement />
        <RoyalCouple />
        <Celebrations />
        <RoyalPalace />
        <Countdown />
        <RoyalGallery />
        <RoyalRsvp />
      </main>
      <div inert={!entered}>
        <Farewell />
        {entered ? <MusicPlayer /> : null}
      </div>
    </MotionConfig>
  );
}
