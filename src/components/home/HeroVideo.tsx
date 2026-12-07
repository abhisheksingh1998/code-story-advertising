"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type Props = {
  className?: string;
};

/**
 * Cross-browser muted autoplay background video.
 * Safari/iOS require muted + playsInline; we also force muted in JS
 * and retry play() on load / visibility / user gesture fallbacks.
 */
export default function HeroVideo({ className }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let cancelled = false;

    const prepare = () => {
      video.defaultMuted = true;
      video.muted = true;
      video.volume = 0;
      video.setAttribute("muted", "");
      video.setAttribute("autoplay", "");
      video.setAttribute("loop", "");
      video.setAttribute("playsinline", "");
      video.setAttribute("webkit-playsinline", "true");
      video.playsInline = true;
    };

    const tryPlay = async () => {
      if (cancelled || !video) return;
      prepare();
      try {
        const playPromise = video.play();
        if (playPromise !== undefined) {
          await playPromise;
        }
        if (!cancelled) setReady(true);
      } catch {
        // Autoplay may be blocked until a gesture or visibility change.
      }
    };

    prepare();
    void tryPlay();

    const onCanPlay = () => void tryPlay();
    const onLoadedData = () => {
      if (!cancelled) setReady(true);
      void tryPlay();
    };
    const onPlaying = () => {
      if (!cancelled) setReady(true);
    };
    const onError = () => {
      if (!cancelled) setFailed(true);
    };
    const onVisibility = () => {
      if (document.visibilityState === "visible") void tryPlay();
    };
    const onGesture = () => void tryPlay();

    video.addEventListener("canplay", onCanPlay);
    video.addEventListener("loadeddata", onLoadedData);
    video.addEventListener("playing", onPlaying);
    video.addEventListener("error", onError);
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("touchstart", onGesture, { once: true, passive: true });
    window.addEventListener("click", onGesture, { once: true });

    return () => {
      cancelled = true;
      video.removeEventListener("canplay", onCanPlay);
      video.removeEventListener("loadeddata", onLoadedData);
      video.removeEventListener("playing", onPlaying);
      video.removeEventListener("error", onError);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("touchstart", onGesture);
      window.removeEventListener("click", onGesture);
    };
  }, []);

  return (
    <div className={cn("absolute inset-0 overflow-hidden bg-black", className)}>
      {/* Poster stays visible until the first video frame is ready */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/videos/hero-poster.jpg"
        alt=""
        aria-hidden
        className={cn(
          "absolute inset-0 h-full w-full object-cover transition-opacity duration-700",
          ready ? "opacity-0" : "opacity-100"
        )}
        draggable={false}
      />

      {!failed ? (
        <video
          ref={videoRef}
          className={cn(
            "absolute inset-0 h-full w-full object-cover scale-105 transition-opacity duration-700",
            ready ? "opacity-100" : "opacity-0"
          )}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="/videos/hero-poster.jpg"
          disablePictureInPicture
          disableRemotePlayback
          controls={false}
          tabIndex={-1}
          aria-hidden
        >
          <source src="/videos/hero.mp4" type="video/mp4" />
        </video>
      ) : null}
    </div>
  );
}
