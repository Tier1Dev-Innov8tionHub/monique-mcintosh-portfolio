import type { Metadata } from "next";
import Link from "next/link";
import { ClosingCta } from "@/components/ClosingCta";
import { ArrowRightIcon } from "@/components/Icons";
import { siteCopy } from "@/lib/copy";

export const metadata: Metadata = {
  title: "Summer 2027 internship interests",
  description:
    "How Monique McIntosh’s marketing and training work points toward a Summer 2027 internship in AI adoption and product marketing.",
};

export default function DirectionPage() {
  return (
    <>
      <header className="page-hero container">
        <p className="eyebrow">Summer 2027 internships</p>
        <h1>AI adoption and product marketing</h1>
        <p className="lede">{siteCopy.focus.statement}</p>
        <p className="lede lede-soft">
          I’m based in North Carolina and expect to graduate in May 2028. For Summer 2027,
          I’m looking for a team where I can put that training to work in one of two ways.
        </p>
      </header>
      <div className="container direction">
        <article>
          <h2>AI adoption and enablement</h2>
          <p>
            I’d like to write plain-language guides and build workshops around tasks people
            already do. I co-developed a digital and AI course for 30 Caribbean hospitality
            owners, and I’ve worked on onboarding and training documentation at Epic Transformation.
          </p>
          <Link className="text-link" href="/work/digital-training">Explore the course <ArrowRightIcon /></Link>
        </article>
        <article>
          <h2>Product marketing</h2>
          <p>
            I’d like to work on positioning, launch messaging and content that helps
            customers decide whether a product fits their needs. At Expo Jamaica, I
            explained digital payments to business owners in person and on camera.
            Our booth generated hundreds of qualified B2B leads.
          </p>
          <Link className="text-link" href="/work/marketing-a-payments-product">See the payments project <ArrowRightIcon /></Link>
        </article>
      </div>
      <ClosingCta />
    </>
  );
}
