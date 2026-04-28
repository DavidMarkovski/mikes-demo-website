import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Bin hire · Mike's Demolition · Brunswick",
  description:
    "Skip and bin hire from 2m³ to 9m³ across Brunswick, Point Cook, South Yarra and surrounds. Mixed waste, clean fill, hardwaste — flexible swap-outs.",
};

const bins = [
  {
    size: "2",
    name: "Mini · domestic",
    desc: "Bathroom reno, garage tidy, garden cleanup. Fits in a single car space.",
    dims: "1.8 × 1.2 × 1m",
    capacity: "~2 ute loads",
  },
  {
    size: "4",
    name: "Medium · reno",
    desc: "Kitchen strip, single-room reno, full house clear-out.",
    dims: "2.4 × 1.6 × 1m",
    capacity: "~4 ute loads",
  },
  {
    size: "6",
    name: "Large · build",
    desc: "Whole-house reno, partial demo, multi-room strip-out.",
    dims: "3.0 × 1.7 × 1.2m",
    capacity: "~6 ute loads",
  },
  {
    size: "9",
    name: "Hook · commercial",
    desc: "Larger demolition, commercial fit-out, ongoing build with swap-outs.",
    dims: "3.6 × 2.0 × 1.4m",
    capacity: "~9 ute loads",
  },
];

const faqs = [
  {
    q: "How long can I keep the bin?",
    a: "Standard hire is 7 days. Most jobs need that. If you need longer just let me know up front — extra weeks are charged at a flat rate, not per day.",
  },
  {
    q: "What can I put in it?",
    a: "Depends on the bin you book. Mixed waste bins take most things. Clean-fill bins are concrete, brick, soil only. Hardwaste bins skip the food waste and chemicals. I'll match the bin to your job at quote stage.",
  },
  {
    q: "Do I need a council permit?",
    a: "Only if it's going on the road or footpath. On private property — driveway, front yard — no permit needed. If it's roadside I can advise on the permit process or sometimes route the bin to a different position to avoid it.",
  },
  {
    q: "What if I fill it before the job's done?",
    a: "Call and I'll swap it out — usually within 24 hours. Cheaper than upsizing if you only fill it twice.",
  },
  {
    q: "How much weight can it hold?",
    a: "Mixed-waste bins are weight-capped to keep them road-legal. For heavy fills (concrete, brick, soil) book a clean-fill bin — different size limits, different price, but you can fill it to the brim.",
  },
];

export default function BinHirePage() {
  return (
    <>
      <section className="service-hero">
        <div className="service-hero__grid">
          <div className="service-hero__copy">
            <div>
              <div className="stencil">
                <span className="stencil__num">SVC · 04</span>
                <span className="stencil__label">Bin hire</span>
              </div>
              <h1>
                Skip dropped.
                <br />
                <span style={{ color: "var(--accent)" }}>
                  Where you need it.
                </span>
              </h1>
              <p>
                2m³ to 9m³ skips, dropped on the morning, picked up when
                you&apos;re done. Mixed waste, clean fill or hardwaste —
                swap-outs on long jobs.
              </p>
              <div className="service-hero__icon">
                <svg
                  width="80"
                  height="80"
                  viewBox="0 0 32 32"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="square"
                >
                  <path d="M4 10h24l-2 16H6zM10 6h12l2 4H8zM12 14v8M16 14v8M20 14v8" />
                </svg>
              </div>
            </div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              <a className="btn btn--primary" href="tel:0410645147">
                Call · 0410 645 147
              </a>
              <Link className="btn btn--ghost" href="/contact">
                Get a quote
              </Link>
            </div>
          </div>
          <div className="service-hero__photo service-hero__photo--placeholder">
            Photo coming soon
          </div>
        </div>
      </section>
      <div className="hazard reverse thin" />

      <section className="section section--paper">
        <div className="container wide">
          <div className="section-head">
            <div className="eyebrow" style={{ color: "var(--ink)" }}>
              <span className="rule" style={{ background: "var(--ink)" }} />
              <span>Sizes · 01</span>
            </div>
            <h2>
              Pick a size.
              <br />
              Or call and I&apos;ll pick one for you.
            </h2>
            <p>
              Standard 7-day hire. Longer if you need it. Same-week drop-off
              across Brunswick, Coburg, Pascoe Vale, Footscray, Essendon and
              Reservoir.
            </p>
          </div>

          <div className="bin-grid">
            {bins.map((b) => (
              <div className="bin-card" key={b.size}>
                <div className="bin-card__size">
                  {b.size}
                  <sup>m³</sup>
                </div>
                <div className="bin-card__name">{b.name}</div>
                <p className="bin-card__desc">{b.desc}</p>
                <div className="bin-card__meta">
                  <span>{b.dims}</span>
                  <span>{b.capacity}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--dark faqs">
        <div className="container narrow">
          <div className="section-head">
            <div className="eyebrow">
              <span className="rule" />
              <span>Common questions · 02</span>
            </div>
            <h2>Things people ask.</h2>
            <p>Quick answers — call if yours isn&apos;t here.</p>
          </div>
          {faqs.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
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
              <h2>Need a skip this week?</h2>
              <p>
                Same-week drop usually fine. Call before 4pm and we&apos;ll
                often get it there next day.
              </p>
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
