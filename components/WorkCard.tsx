import Link from "next/link";
import type { WorkItem } from "@/lib/work";
import { CaseVisual } from "./CaseVisual";
import { Reveal } from "./Reveal";

export function WorkCard({
  item,
  index,
  total,
}: {
  item: WorkItem;
  index: number;
  total: number;
}) {
  const pad = (n: number) => String(n).padStart(2, "0");
  const meta = item.role ?? item.client;
  return (
    <Reveal>
      <Link className="work-card" href={`/work/${item.slug}`}>
        <div className="work-visual">
          <CaseVisual item={item} priority={index === 0} />
          <div className="work-shade" />
          <span className="work-count">
            {pad(index + 1)} / {pad(total)}
          </span>
        </div>
        <div className="work-meta">
          <span className="work-client">{meta}</span>
          {item.period && (
            <>
              <span aria-hidden="true">·</span>
              <span>{item.period}</span>
            </>
          )}
        </div>
        <h3>{item.title}</h3>
        {item.source === "record" && item.lede && <p className="work-summary">{item.lede}</p>}
      </Link>
    </Reveal>
  );
}
