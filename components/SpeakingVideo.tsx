"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { VideoConfig } from "@/lib/media";
import { PlayIcon } from "./Icons";

export function SpeakingVideo({ video }: { video: VideoConfig }) {
  const [playing, setPlaying] = useState(false);
  const ref = useRef<HTMLVideoElement>(null);
  const ready = video.src.length > 0;

  function start() {
    if (!ready) return;
    setPlaying(true);
    requestAnimationFrame(() => ref.current?.play().catch(() => {}));
  }

  return (
    <figure className="video-module">
      <div className="video-frame" style={{ aspectRatio: `${video.posterWidth} / ${video.posterHeight}` }}>
        {playing ? (
          <video
            ref={ref}
            src={video.src}
            poster={video.poster}
            controls
            playsInline
            preload="metadata"
            aria-label={video.title}
          />
        ) : (
          <>
            <Image
              src={video.poster}
              alt={video.title}
              fill
              sizes="(min-width: 1024px) 380px, 80vw"
              style={{ objectFit: "cover" }}
              priority
            />
            <div className="video-shade" />
            <button
              type="button"
              className="video-play"
              onClick={start}
              disabled={!ready}
              aria-label={ready ? `Play video: ${video.title}` : "Video coming soon"}
            >
              <PlayIcon width={26} height={26} />
            </button>
            {!ready && <span className="video-badge">Full clip coming soon</span>}
          </>
        )}
      </div>
      <figcaption>
        <strong>{video.title}</strong>
        <span>{video.caption}</span>
      </figcaption>
    </figure>
  );
}
