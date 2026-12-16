import Image from "next/image";
import type { WorkItem } from "@/lib/work";

export function CaseVisual({ item, priority = false }: { item: WorkItem; priority?: boolean }) {
  const photos = item.gallery?.slice(0, 3);
  if (photos && photos.length > 0) {
    return (
      <div className="visual visual-photos" data-count={photos.length}>
        {photos.map((src, i) => (
          <div className="visual-photo" key={src}>
            <Image
              src={src}
              alt={i === 0 ? item.title : ""}
              fill
              sizes="(min-width: 1024px) 320px, 40vw"
              style={{ objectFit: "cover" }}
              priority={priority}
            />
          </div>
        ))}
      </div>
    );
  }
  const long = item.figure.length > 8;
  return (
    <div className="visual visual-metric">
      <div className="metric-art" aria-hidden="true" />
      <div className="metric-copy">
        <span className={long ? "metric-figure metric-figure-long" : "metric-figure"}>{item.figure}</span>
        <span className="metric-label">{item.figureLabel}</span>
      </div>
    </div>
  );
}
