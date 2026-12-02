"use client";

import { useEffect, useState } from "react";
import { Pause, Play } from "lucide-react";

const HERO_YOUTUBE_ID = "VLzq7yJL81o";
const HERO_START_SECONDS = 30 * 60 + 49;
const HERO_END_SECONDS = 32 * 60;

const heroEmbedSrc = `https://www.youtube-nocookie.com/embed/${HERO_YOUTUBE_ID}?autoplay=1&mute=1&loop=1&playlist=${HERO_YOUTUBE_ID}&start=${HERO_START_SECONDS}&end=${HERO_END_SECONDS}&controls=0&rel=0&modestbranding=1&playsinline=1`;
const heroPoster = `https://i.ytimg.com/vi/${HERO_YOUTUBE_ID}/maxresdefault.jpg`;

/** Muted, looping background clip excerpted from a Sunday service. */
export default function HeroVideo() {
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    // Respect visitors who prefer reduced motion: show the still frame instead
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPlaying(false);
    }
  }, []);

  return (
    <>
      {playing ? (
        <iframe
          src={heroEmbedSrc}
          title="Wayman Temple Sunday service excerpt"
          allow="autoplay; encrypted-media; picture-in-picture"
          className="absolute inset-0 h-full w-full"
          aria-hidden="true"
          tabIndex={-1}
        />
      ) : (
        <img src={heroPoster} alt="" className="absolute inset-0 h-full w-full object-cover" aria-hidden="true" />
      )}
      <button
        onClick={() => setPlaying(!playing)}
        aria-label={playing ? "Pause background video" : "Play background video"}
        className="absolute top-24 right-4 z-10 flex sm:top-auto sm:bottom-32 h-10 w-10 items-center justify-center rounded-full bg-black/30 text-white/80 ring-1 ring-white/20 backdrop-blur-sm transition-colors hover:bg-black/50 hover:text-white sm:right-6 lg:bottom-36"
      >
        {playing ? <Pause size={16} /> : <Play size={16} className="ml-0.5" />}
      </button>
    </>
  );
}
