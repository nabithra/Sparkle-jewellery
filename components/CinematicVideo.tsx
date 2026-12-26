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
  const [controlsVisible, setControlsVisible] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    const section = video?.closest("section") ?? video?.parentElement;
    if (!video || !section) return;

    let hideTimer: ReturnType<typeof setTimeout>;
    const reveal = () => {
      setControlsVisible(true);
      clearTimeout(hideTimer);
      hideTimer = setTimeout(() => setControlsVisible(false), 2000);
    };
    section.addEventListener("pointermove", reveal, { passive: true });
    section.addEventListener("pointerdown", reveal, { passive: true });
    video.addEventListener("play", reveal);
    return () => {
      clearTimeout(hideTimer);
      section.removeEventListener("pointermove", reveal);
      section.removeEventListener("pointerdown", reveal);
      video.removeEventListener("play", reveal);
    };
  }, []);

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
        data-idle={playing && !controlsVisible ? "" : undefined}
        type="button"
        aria-label={`${playing ? "Pause" : "Play"} ${label} video`}
        onClick={toggle}
      >
        <span className="video-toggle-icon">
          <svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
            {playing ? <path d="M4 3h3v10H4zm5 0h3v10H9z" /> : <path d="m5 3 8 5-8 5z" />}
          </svg>
        </span>
      </button>
    </div>
  );
}

function startVideo(video: HTMLVideoElement, src: string) {
  if (!video.getAttribute("src")) video.src = src;
  if (video.paused) void video.play().catch(() => {});
}
