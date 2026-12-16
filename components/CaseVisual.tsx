import Image from "next/image";
import type { WorkItem } from "@/lib/work";

function ProjectArt({ payments }: { payments: boolean }) {
  const ink = "#102e36";
  const paper = "#fffcf3";
  const mint = "#7ed7be";
  const mango = "#ffad6b";
  return (
    <svg
      className="visual project-art"
      viewBox="0 0 560 260"
      aria-hidden="true"
      style={{ backgroundColor: payments ? "#ffd5af" : "#b9e8d8" }}
      stroke={ink}
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    >
      <circle cx="280" cy="130" r="112" fill={payments ? mango : mint} stroke="none" />
      <ellipse cx="280" cy="130" rx="207" ry="64" transform="rotate(-17 280 130)" strokeWidth="1.4" />
      {payments ? (
        <>
          <g transform="rotate(12 320 130)">
            <rect x="263" y="34" width="113" height="192" rx="18" fill={ink} />
            <rect x="257" y="30" width="113" height="192" rx="18" fill={paper} />
            <path d="M298 43h31M302 211h23" strokeWidth="5" />
            <circle cx="314" cy="100" r="28" fill={mint} />
            <path d="m301 100 9 9 17-18" strokeWidth="5" />
          </g>
          <g transform="rotate(-12 232 160)">
            <rect x="162" y="117" width="151" height="94" rx="12" fill={ink} />
            <rect x="156" y="111" width="151" height="94" rx="12" fill={mint} />
            <rect x="172" y="131" width="28" height="20" rx="5" fill={paper} />
            <path d="M173 181h48M234 181h14" strokeWidth="5" />
            <circle cx="274" cy="139" r="11" fill={mango} />
          </g>
        </>
      ) : (
        <g transform="rotate(-6 280 130)">
          <path d="M159 82q60-9 121 19 61-28 121-19v124q-63-11-121 10-58-21-121-10Z" fill={ink} />
          <path d="M156 73q72-8 124 20 52-28 124-20v124q-71-8-124 11-53-19-124-11Z" fill={mango} />
          <path d="M173 56q68 0 107 37 39-37 107-37v121q-68 0-107 31-39-31-107-31Z" fill={paper} />
          <path d="M280 93v115M194 90q32 3 63 20M194 112q32 3 63 20M194 134q24 2 42 10M306 157q26-14 58-17" />
          <path d="M335 69q3 31 32 31-29 3-32 32-3-29-32-32 29 0 32-31Z" fill={mango} />
        </g>
      )}
      <path d="M134 43q1 20 20 20-19 1-20 20-1-19-20-20 19 0 20-20ZM435 157q1 16 16 16-15 1-16 16-1-15-16-16 15 0 16-16Z" fill={paper} />
    </svg>
  );
}

export function CaseVisual({ item, priority = false }: { item: WorkItem; priority?: boolean }) {
  if (item.slug === "digital-training" || item.slug === "marketing-a-payments-product") {
    return <ProjectArt payments={item.slug === "marketing-a-payments-product"} />;
  }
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
