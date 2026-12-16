import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CaseVisual } from "@/components/CaseVisual";
import { ClosingCta } from "@/components/ClosingCta";
import { ArrowLeftIcon, ArrowRightIcon } from "@/components/Icons";
import { ParallaxImage } from "@/components/ParallaxImage";
import { allWork, findWork } from "@/lib/work";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return allWork.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const item = findWork(slug);
  if (!item) return {};
  return { title: item.title, description: item.lede };
}

export default async function WorkDetail({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const item = findWork(slug);
  if (!item) notFound();
  const idx = allWork.findIndex((w) => w.slug === slug);
  const next = allWork[(idx + 1) % allWork.length];
  const hasGallery = Boolean(item.gallery && item.gallery.length > 0);
  const meta: { label: string; value: string }[] = [];
  if (item.client && item.client !== item.title) meta.push({ label: "Client", value: item.client });
  if (item.period) meta.push({ label: "Period", value: item.period });
  if (hasGallery) meta.push({ label: "Highlight", value: `${item.figure} · ${item.figureLabel}` });

  return (
    <>
      <article>
        <div className="container case-head">
          <Link className="back-link" href="/work">
            <ArrowLeftIcon width={16} height={16} /> Back to all work
          </Link>
          <p className="eyebrow">{item.category}</p>
          <h1>{item.title}</h1>
          {item.role && <p className="lede">{item.role}</p>}
          {meta.length > 0 && (
            <dl className="meta-grid">
              {meta.map((m) => (
                <div key={m.label}>
                  <dt>{m.label}</dt>
                  <dd>{m.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>

        <div className={`container case-body${hasGallery ? "" : " illustrated"}`}>
          {!hasGallery && (
            <div className="case-visual">
              <CaseVisual item={item} priority />
            </div>
          )}
          <div className="case-blocks">
            {item.blocks.map((b) => (
              <section key={b.label}>
                <h2>{b.label}</h2>
                <p>{b.text}</p>
              </section>
            ))}
            {item.href && (
              <a className="text-link" href={item.href}>
                {item.hrefLabel ?? item.href} <ArrowRightIcon />
              </a>
            )}
          </div>
        </div>

        {item.gallery && hasGallery && (
          <div className="container gallery" data-count={item.gallery.length}>
            {item.gallery.map((src, i) => (
              <ParallaxImage key={src} src={src} alt={`${item.title}: photo ${i + 1} of ${item.gallery?.length ?? 1}`} priority={i === 0} />
            ))}
          </div>
        )}

        <div className="container next-wrap">
          <Link className="next-project" href={`/work/${next.slug}`}>
            <span>
              Next project <ArrowRightIcon width={16} height={16} />
            </span>
            <strong>{next.title}</strong>
          </Link>
        </div>
      </article>
      <ClosingCta />
    </>
  );
}
