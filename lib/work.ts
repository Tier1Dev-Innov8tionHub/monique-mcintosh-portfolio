import { cases } from "./content";
import { projects } from "./copy";

export type WorkBlock = { label: string; text: string };

export type WorkItem = {
  slug: string;
  title: string;
  client?: string;
  role?: string;
  period?: string;
  lede?: string;
  figure: string;
  figureLabel: string;
  gallery?: string[];
  blocks: WorkBlock[];
  href?: string;
  hrefLabel?: string;
  source: "selected" | "record";
};

const recordExtras: Record<string, { slug: string; label: string }> = {
  "brand-content-at-scale": { slug: "red-stripe", label: "On the record" },
  "marketing-a-payments-product": { slug: "sky-blue-transactions", label: "On the record" },
};

export const selectedWork: WorkItem[] = projects.map((p) => {
  const extra = recordExtras[p.slug];
  const record = extra ? cases.find((c) => c.slug === extra.slug) : undefined;
  const blocks: WorkBlock[] = [
    { label: "Audience", text: p.audience },
    { label: "What I did", text: p.did },
    { label: p.whyLabel, text: p.why },
  ];
  if (record && extra) blocks.push({ label: extra.label, text: record.result });
  return {
    slug: p.slug,
    title: p.title,
    role: p.role,
    lede: p.role,
    figure: p.figure,
    figureLabel: p.figureLabel,
    gallery: p.gallery,
    blocks,
    source: "selected",
  };
});

const covered = new Set(Object.values(recordExtras).map((e) => e.slug));

export const recordWork: WorkItem[] = cases
  .filter((c) => !covered.has(c.slug))
  .map((c) => ({
    slug: c.slug,
    title: c.title,
    client: c.client,
    period: c.period,
    lede: c.summary,
    figure: c.figure,
    figureLabel: c.figureLabel,
    gallery: c.gallery,
    blocks: [
      { label: c.kicker, text: c.summary },
      { label: "Result", text: c.result },
    ],
    href: c.href,
    hrefLabel: c.hrefLabel,
    source: "record",
  }));

export const allWork: WorkItem[] = [...selectedWork, ...recordWork];

export function findWork(slug: string) {
  return allWork.find((w) => w.slug === slug);
}
