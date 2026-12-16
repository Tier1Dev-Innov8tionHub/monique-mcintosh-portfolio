import Link from "next/link";
import type { WorkItem } from "@/lib/work";
import { CaseVisual } from "./CaseVisual";
import { ArrowRightIcon } from "./Icons";

export function WorkCard({ item }: { item: WorkItem }) {
  return (
    <Link className="work-card" href={`/work/${item.slug}`}>
      <div className="work-visual">
        <CaseVisual item={item} />
      </div>
      <p className="eyebrow">{item.category}</p>
      <h3>{item.title} <ArrowRightIcon width={24} height={24} /></h3>
      <p className="work-summary">{item.lede}</p>
    </Link>
  );
}
