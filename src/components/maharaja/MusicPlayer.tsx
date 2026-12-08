import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import { useRef, useState } from "react";

import { weddingData } from "@/config/weddingData";

const buttonClass =
  "inline-flex size-11 items-center justify-center rounded-full text-champagne transition-colors hover:bg-gold hover:text-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold";

/**
 * Optional background music. Nothing is fetched or played until the guest presses play.
 */
export function MusicPlayer() {
  const { url, title } = weddingData.music;
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);

  if (!url) return null;

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      void audio.play().catch(() => setPlaying(false));
    } else {
      audio.pause();
    }
  };

  return (
    <div
      role="group"
      aria-label={`Background music: ${title}`}
      className="fixed bottom-3 right-3 z-40 sm:bottom-4 sm:right-4 flex items-center gap-1 rounded-full border border-gold/60 bg-deep/90 p-1 shadow-xl backdrop-blur-sm"
    >
      <audio
        ref={audioRef}
        src={url}
        loop
        preload="none"
        muted={muted}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button
        type="button"
        className={buttonClass}
        aria-label={playing ? "Pause music" : "Play music"}
        onClick={toggle}
      >
        {playing ? (
          <Pause className="size-4" aria-hidden="true" />
        ) : (
          <Play className="size-4" aria-hidden="true" />
        )}
      </button>
      <button
        type="button"
        className={buttonClass}
        aria-label={muted ? "Unmute music" : "Mute music"}
        aria-pressed={muted}
        onClick={() => setMuted((m) => !m)}
      >
        {muted ? (
          <VolumeX className="size-4" aria-hidden="true" />
        ) : (
          <Volume2 className="size-4" aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
