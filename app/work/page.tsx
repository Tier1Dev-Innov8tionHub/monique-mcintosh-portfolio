import type { Metadata } from "next";
import Link from "next/link";
import { ClosingCta } from "@/components/ClosingCta";
import { ListRows } from "@/components/ListRows";
import { Reveal } from "@/components/Reveal";
import { WorkCard } from "@/components/WorkCard";
import { archiveSections, clients, metrics } from "@/lib/content";
import { siteCopy } from "@/lib/copy";
import { recordWork, selectedWork } from "@/lib/work";

export const metadata: Metadata = {
  title: "Work",
  description: siteCopy.work.intro,
};

export default function WorkPage() {
  return (
    <>
      <header className="page-hero container">
        <p className="eyebrow">Work</p>
        <h1>{siteCopy.work.title}</h1>
        <p className="lede">{siteCopy.work.intro}</p>
      </header>

      <section className="section container" aria-labelledby="selected-title">
        <h2 id="selected-title" className="sr-only">Selected work</h2>
        <div className="work-list">
          {selectedWork.map((item, i) => (
            <WorkCard key={item.slug} item={item} index={i} total={selectedWork.length} />
          ))}
        </div>
      </section>

      <section className="section-tint section">
        <div className="container">
          <div className="section-head">
            <h2>More from the record</h2>
          </div>
          <div className="metrics">
            {metrics.map((m) => (
              <Reveal key={m.figure}>
                <div className="metric">
                  <strong>{m.figure}</strong>
                  <p>{m.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="work-grid">
            {recordWork.map((item, i) => (
              <WorkCard key={item.slug} item={item} index={i} total={recordWork.length} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container two-col">
          {archiveSections.map((section) => (
            <div key={section.title}>
              <h2 className="col-heading">{section.title}</h2>
              <ListRows items={section.items} />
            </div>
          ))}
        </div>
      </section>

      <section className="section-tint section">
        <div className="container">
          <div className="section-head">
            <div>
              <h2>{siteCopy.organizations.title}</h2>
              <p className="section-intro">{siteCopy.organizations.intro}</p>
            </div>
          </div>
          <ul className="org-list">
            {clients.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
          <p className="section-intro">
            Want the speaking side? <Link className="inline-link" href="/speaking">See speaking</Link>.
          </p>
        </div>
      </section>
      <ClosingCta />
    </>
  );
}
