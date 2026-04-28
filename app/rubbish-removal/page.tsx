import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Rubbish removal · Mike's Demolition · Brunswick",
  description:
    "Rubbish removal across Brunswick, Point Cook, South Yarra and surrounds. Single load to whole-house clear-outs, sorted and disposed of correctly.",
};

const scopeItems = [
  "Single-item, single-load and same-day pickups across Brunswick and surrounds.",
  "Garage, shed and back-yard clear-outs.",
  "Deceased estate and downsizing clearances — sensitive, thorough, no judgement.",
  "Hoarder situations — paced, respectful, often staged across multiple visits.",
  "Hardwaste pickups for property managers and real-estate agents.",
  "Builder leftovers and post-construction debris.",
  "Goods sorted to charity, recycling and tip — itemised receipts on request.",
  "All loading included — you don't lift a thing unless you want to.",
];

const faqs = [
  {
    q: "How is this different from hiring a skip?",
    a: "You don't load it. I bring the truck, my mate where needed, and we lift everything out. Faster than skip hire and you don't end up with a bin in your driveway for a week.",
  },
  {
    q: "What can't you take?",
    a: "Friable asbestos, chemicals, paint in any volume, gas bottles. I'll point you to the right service for those. Everything else — yes.",
  },
  {
    q: "Do you sort properly or just go to tip?",
    a: "Sort properly. Anything in good condition goes to charity (Salvos, Vinnies, Brotherhood). Metals, e-waste and clean timber to recyclers. Mixed waste to a transfer station with sorting capability. I'll show you the receipts if you want them.",
  },
  {
    q: "Can you do a deceased estate clearance?",
    a: "Yes — handled with care. We can stage it across visits if family need time, hold items aside, and provide receipts for anything donated for estate records.",
  },
  {
    q: "How are you priced?",
    a: "By volume and tip fees, not by the hour. Fixed quote up front based on photos or a site walk-through. No surprises on the day.",
  },
];

export default function RubbishRemovalPage() {
  return (
    <>
      <section className="service-hero">
        <div className="service-hero__grid">
          <div className="service-hero__copy">
            <div>
              <div className="stencil">
                <span className="stencil__num">SVC · 03</span>
                <span className="stencil__label">Rubbish removal</span>
              </div>
              <h1>
                One load.
                <br />
                <span style={{ color: "var(--accent)" }}>Whole house.</span>
              </h1>
              <p>
                Single ute load to full-house clear-outs. Garages, deceased
                estates, hoarder situations, builder leftovers. Sorted to
                charity, recycling and tip — not just tipped.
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
                  <path d="M2 22h6l4-4h12v6H2zM14 18V8h8M18 8V4h6v4M22 18l-2-10" />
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
          <div className="scope">
            <div>
              <div className="eyebrow" style={{ color: "var(--ink)" }}>
                <span
                  className="rule"
                  style={{ background: "var(--ink)" }}
                />
                <span>Scope · 01</span>
              </div>
              <h2>What&apos;s in.</h2>
              <p
                style={{
                  color: "var(--ink-soft-dark)",
                  fontSize: 16,
                  lineHeight: 1.6,
                  marginTop: 24,
                }}
              >
                From a ute load to a 20-tonne truck-and-trailer. Same approach:
                lift, sort, dispose properly, sweep up after.
              </p>
            </div>
            <ul className="scope__list">
              {scopeItems.map((item, i) => (
                <li key={i}>
                  <span className="num">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text">{item}</span>
                </li>
              ))}
            </ul>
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
              <h2>Got a pile?</h2>
              <p>Send a couple of photos. I&apos;ll quote it back the same day.</p>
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
