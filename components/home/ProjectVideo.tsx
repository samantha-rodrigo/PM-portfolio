"use client";

// Looping, muted cover video for a project card. Nothing but the poster is
// downloaded until the card is near the viewport, playback pauses when it
// leaves, and visitors who prefer reduced motion only ever see the poster.
import { useEffect, useRef } from "react";

export default function ProjectVideo({ src, poster, label }: { src: string; poster?: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    video.muted = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        // play() rejects if the browser blocks autoplay; the poster stays up.
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { rootMargin: "100px" }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload="none"
      aria-label={label}
      className="absolute inset-0 block h-full w-full object-cover"
    />
  );
}
