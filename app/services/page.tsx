import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowIcon,
  BinIcon,
  PartialDemoIcon,
  RubbishIcon,
  SiteCleansIcon,
} from "@/components/icons";

export const metadata: Metadata = {
  title: "Services · Mike's Demolition",
  description:
    "Partial demolition, site cleans, rubbish removal and bin hire across Brunswick, Point Cook, South Yarra and surrounds.",
};

const services = [
  {
    num: "01",
    href: "/partial-demolition",
    title: "Partial demolition",
    desc: "Internal strip-outs, wall removals, garages, rear extensions, fire and water make-safes. Surgical work next to retained structure.",
    icon: <PartialDemoIcon size={56} />,
  },
  {
    num: "02",
    href: "/site-cleans",
    title: "Site cleans",
    desc: "End-of-build, end-of-trade and pre-handover cleans. Skip-loaded, swept, ready for the next crew or settlement walk.",
    icon: <SiteCleansIcon size={56} />,
  },
  {
    num: "03",
    href: "/rubbish-removal",
    title: "Rubbish removal",
    desc: "Single load to whole-house clear-outs. Garages, deceased estates, hoarders, builder leftovers. Sorted and disposed of correctly.",
    icon: <RubbishIcon size={56} />,
  },
  {
    num: "04",
    href: "/bin-hire",
    title: "Bin hire",
    desc: "2m³ to 9m³ skips, dropped where you need them. Mixed waste, clean fill, hardwaste — flexible swap-outs on long jobs.",
    icon: <BinIcon size={56} />,
  },
];

export default function ServicesHubPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container wide">
          <div className="stencil">
            <span className="stencil__num">04</span>
            <span className="stencil__label">Services · index</span>
          </div>
          <h1>
            Four things.
            <br />
            <span className="accent">Done properly.</span>
          </h1>
          <p>
            Pick the one that matches your job — or just call and I&apos;ll work
            it out with you in five minutes.
          </p>
        </div>
      </section>
      <div className="hazard reverse thin" />

      <section className="section section--dark">
        <div className="container wide">
          {services.map((s) => (
            <Link key={s.num} className="svc-row" href={s.href}>
              <span className="svc-row__num">{s.num}</span>
              <span className="svc-row__icon">{s.icon}</span>
              <div>
                <h2 className="svc-row__title">{s.title}</h2>
                <p className="svc-row__desc">{s.desc}</p>
              </div>
              <span className="svc-row__arrow">
                <ArrowIcon size={32} strokeWidth={2} />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section
        className="section section--dark"
        style={{ padding: "64px 0", borderTop: "1px solid var(--line)" }}
      >
        <div className="container wide">
          <div className="cta-strip">
            <div>
              <h2>Not sure which one?</h2>
              <p>Send me a couple of photos. I&apos;ll tell you what&apos;s involved.</p>
            </div>
            <div
              className="cta-strip__buttons"
              style={{ display: "flex", gap: 8, flexWrap: "wrap" }}
            >
              <a className="btn btn--primary" href="tel:0410645147">
                Call · 0410 645 147
              </a>
              <Link className="btn btn--ghost" href="/contact">
                Email Mike
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
