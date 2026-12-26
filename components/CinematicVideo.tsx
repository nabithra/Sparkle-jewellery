"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  className: string;
  src: string;
  poster: string;
  label: string;
};

export function CinematicVideo({ className, src, poster, label }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const preference = useRef<boolean | null>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !("IntersectionObserver" in window)) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    const sync = () => {
      if (visible && !document.hidden && (preference.current ?? !motion.matches)) {
        startVideo(video, src);
      } else {
        video.pause();
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    }, { threshold: 0.1 });
    observer.observe(video);
    motion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      video.pause();
    };
  }, [src]);

  function toggle() {
    const video = videoRef.current;
    if (!video) return;
    preference.current = !playing;
    if (playing) video.pause();
    else startVideo(video, src);
  }

  return (
    <div className={className}>
      <video
        ref={videoRef}
        muted
        loop
        playsInline
        preload="none"
        poster={poster}
        aria-hidden="true"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => setPlaying(false)}
      />
      <button
        className="video-toggle"
        type="button"
        aria-label={`${playing ? "Pause" : "Play"} ${label} video`}
        onClick={toggle}
      >
        {playing ? "Pause video" : "Play video"}
      </button>
    </div>
  );
}

function startVideo(video: HTMLVideoElement, src: string) {
  if (!video.getAttribute("src")) video.src = src;
  if (video.paused) void video.play().catch(() => {});
}
