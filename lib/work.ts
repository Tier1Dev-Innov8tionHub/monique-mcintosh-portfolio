import { cases } from "./content";
import { projects } from "./copy";

export type WorkBlock = { label: string; text: string };

export type WorkItem = {
  slug: string;
  category: string;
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
};

const recordExtras: Record<string, string> = {
  "brand-content-at-scale": "red-stripe",
  "marketing-a-payments-product": "sky-blue-transactions",
};

const projectWork: WorkItem[] = projects.map((p) => {
  const record = cases.find((c) => c.slug === recordExtras[p.slug]);
  const blocks: WorkBlock[] = [
    { label: "Audience", text: p.audience },
    { label: "What I did", text: p.did },
    { label: p.whyLabel, text: p.why },
  ];
  if (record) blocks.push({ label: "Results", text: record.result });
  if (p.related) blocks.push(p.related);
  return {
    slug: p.slug,
    category: p.category,
    title: p.title,
    role: p.role,
    lede: p.summary,
    figure: record?.figure ?? p.figure,
    figureLabel: record?.figureLabel ?? p.figureLabel,
    gallery: p.gallery,
    blocks,
  };
});

const covered = new Set(Object.values(recordExtras));

const caseWork: WorkItem[] = cases
  .filter((c) => !covered.has(c.slug))
  .map((c) => ({
    slug: c.slug,
    category: c.kicker,
    title: c.title,
    client: c.client,
    period: c.period,
    lede: c.summary,
    figure: c.figure,
    figureLabel: c.figureLabel,
    gallery: c.gallery,
    blocks: [
      { label: "My work", text: c.summary },
      { label: "Result", text: c.result },
    ],
    href: c.href,
    hrefLabel: c.hrefLabel,
  }));

export const allWork = [...projectWork, ...caseWork];
export const selectedWork = allWork.slice(0, 2);
export const recordWork = allWork.slice(2);

export function findWork(slug: string) {
  return allWork.find((w) => w.slug === slug);
}
