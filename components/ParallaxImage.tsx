"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

export function ParallaxImage({
  src,
  alt,
  priority = false,
}: {
  src: string;
  alt: string;
  priority?: boolean;
}) {
  const frame = useRef<HTMLDivElement>(null);
  const img = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const f = frame.current;
      const i = img.current;
      if (!f || !i) return;
      const rect = f.getBoundingClientRect();
      const progress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
      const shift = (progress - 0.5) * 48;
      i.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0) scale(1.1)`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="parallax-frame" ref={frame}>
      <div className="parallax-img" ref={img}>
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(min-width: 1024px) 420px, 90vw"
          priority={priority}
          style={{ objectFit: "cover" }}
        />
      </div>
    </div>
  );
}
