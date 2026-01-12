import Image from "next/image";
import type { KeyboardEvent, MouseEvent } from "react";

import type { HomeSlide02Reel } from "@/content/home.mock";

type ReelCardProps = {
  reel: HomeSlide02Reel;
  transformClass: string;
  isPlaying: boolean;
  onCardClick: (event: MouseEvent<HTMLElement>) => void;
  onToggle: (reel: HomeSlide02Reel) => void;
  onPointerEnter?: (reel: HomeSlide02Reel) => void;
  onCardKeyDown?: (event: KeyboardEvent<HTMLElement>) => void;
  setVideoRef: (id: string) => (node: HTMLVideoElement | null) => void;
  onVideoEnd: (reel: HomeSlide02Reel) => void;
};

export default function ReelCard({
  reel,
  transformClass,
  isPlaying,
  onCardClick,
  onToggle,
  onPointerEnter,
  onCardKeyDown,
  setVideoRef,
  onVideoEnd,
}: ReelCardProps) {
  const reelLabel = (reel.title ?? reel.caption ?? "Party Fowl").trim();
  const posterSrc = (reel.media?.poster?.src ?? "").trim();
  const posterAlt =
    (reel.media?.poster?.alt ?? reel.title ?? reel.caption ?? "Party Fowl reel").trim() || reelLabel;
  const hasPoster = posterSrc.length > 0;
  const videoSrc = (reel.media?.videoUrl ?? "").trim();
  const hasVideo = videoSrc.length > 0;
  const isCardLinkable = Boolean(reel.href?.trim());
  const articleClasses = [
    "pf-reel",
    transformClass,
    isPlaying ? "is-video-visible is-video-playing" : "",
    "focus-visible:outline focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-4",
    "transition-transform duration-700 ease-out",
  ]
    .filter(Boolean)
    .join(" ");

  const handlePlayButton = (event: MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    onToggle(reel);
  };

  const handlePointerEnter = () => {
    if (onPointerEnter) {
      onPointerEnter(reel);
    }
  };

  return (
    <article
      className={articleClasses}
      data-reel-id={reel.id}
      data-video={hasVideo ? videoSrc : undefined}
      data-platform={reel.platform}
      tabIndex={0}
      onKeyDown={onCardKeyDown}
      onClick={onCardClick}
      onPointerEnter={onPointerEnter ? handlePointerEnter : undefined}
      aria-label={reelLabel}
      role={isCardLinkable ? "link" : "group"}
    >
      <div className="pf-reel__frame">
        <div className="pf-reel__media" aria-hidden="true">
          {hasPoster ? (
            <Image
              src={posterSrc}
              alt={posterAlt}
              width={420}
              height={560}
              sizes="(min-width: 1024px) 420px, (min-width: 768px) 360px, 280px"
              className="pf-reel__poster"
              loading="lazy"
            />
          ) : (
            <div className="pf-reel__poster pf-reel__poster--placeholder" aria-hidden="true" />
          )}
          {hasVideo && (
            <video
              ref={setVideoRef(reel.id)}
              className={`pf-reel__video slide-02__video ${isPlaying ? "slide-02__video--playing" : "slide-02__video--idle"}`}
              src={videoSrc}
              poster={hasPoster ? posterSrc : undefined}
              muted
              playsInline
              preload="metadata"
              aria-hidden="true"
              onEnded={() => onVideoEnd(reel)}
            />
          )}
        </div>
        <button
          type="button"
          className="pf-reel__play"
          aria-label={`${isPlaying ? "Pause" : "Play"} reel: ${reelLabel}`}
          aria-pressed={isPlaying}
          onClick={handlePlayButton}
        >
          <span className="pf-reel__playBtn" aria-hidden="true">
            <span className="pf-reel__icon pf-reel__icon--play">
              <svg viewBox="0 0 24 24">
                <path d="M9 7.5v9l8-4.5-8-4.5z" />
              </svg>
            </span>
            <span className="pf-reel__icon pf-reel__icon--pause">
              <svg viewBox="0 0 24 24">
                <path d="M8.5 7.5h3v9h-3zm4 0h3v9h-3z" />
              </svg>
            </span>
          </span>
        </button>
      </div>
    </article>
  );
}
