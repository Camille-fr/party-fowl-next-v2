'use client';

import { useEffect, useRef } from "react";

const PREFERS_REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

export default function ContactMediaClient() {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") {
      return undefined;
    }

    const video = videoRef.current;
    if (!video) {
      return undefined;
    }

    const mediaQuery = window.matchMedia(PREFERS_REDUCED_MOTION_QUERY);

    const applyPreference = (event?: MediaQueryListEvent | MediaQueryList) => {
      const prefersReduce = event ? event.matches : mediaQuery.matches;
      if (prefersReduce) {
        video.pause();
        return;
      }
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {
          /* ignore blocked autoplay */
        });
      }
    };

    applyPreference();

    const handleChange = (event: MediaQueryListEvent) => {
      applyPreference(event);
    };

    if (typeof mediaQuery.addEventListener === "function") {
      mediaQuery.addEventListener("change", handleChange);
      return () => mediaQuery.removeEventListener("change", handleChange);
    }

    mediaQuery.addListener(handleChange);
    return () => mediaQuery.removeListener(handleChange);
  }, []);

  return (
    <div
      className="pf-contact__media-shell"
      aria-label="Party Fowl rotating chicken demo"
      role="img"
    >
      <div className="pf-contact__media">
        <video
          ref={videoRef}
          className="pf-contact__video"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="/assets/home/slide-08/chill.png"
        >
          <source src="/assets/home/slide-08/chichenrotation.mp4" type="video/mp4" />
          Your browser does not support HTML5 video.
        </video>
      </div>
    </div>
  );
}
