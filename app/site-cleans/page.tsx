import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Site cleans · Mike's Demolition · Brunswick",
  description:
    "End-of-build, end-of-trade and pre-handover site cleans across Brunswick, Point Cook, South Yarra and surrounds.",
};

const scopeItems = [
  "End-of-build cleans — full clear-out before handover, ready for settlement walk.",
  "End-of-trade cleans — between rough-in and fix, between fix and lock-up.",
  "Renovation cleans — owner-builder jobs, post-tradie tidy.",
  "Hardwaste, offcuts, packaging, plasterboard scraps — all sorted, all gone.",
  "Driveway, verge and footpath sweep — leave the street looking like nothing happened.",
  "Skip-on-site loadouts and bin swaps coordinated to the program.",
  "Recyclable separation — metals, timber, clean fill — kept out of landfill where possible.",
  "Same-week scheduling for builders we work with regularly.",
];

const faqs = [
  {
    q: "Is this a builder's clean or a final clean?",
    a: "Builder's clean — heavy waste, offcuts, packaging, sweep-down. If you also need a domestic final clean (windows, polished floors, oven detail) I'll point you to a domestic crew I trust to come in after me.",
  },
  {
    q: "How fast can you turn one around?",
    a: "For builders we work with regularly, often same week or next day. For new clients, give me 3–5 working days.",
  },
  {
    q: "Do you do site cleans for owner-builders?",
    a: "Yes — a lot of our work. Same standard whether it's a single bathroom reno or a four-unit development.",
  },
  {
    q: "What about plasterboard and offcut recycling?",
    a: "Where the volume justifies it, plasterboard goes to a dedicated recycler. Clean timber and metals are separated. Mixed waste goes to a transfer station with sorting capability.",
  },
  {
    q: "Can you work weekends?",
    a: "Saturdays usually fine, Sundays only if it's a tight handover or commercial job with no weekday access. Just ask.",
  },
];

export default function SiteCleansPage() {
  return (
    <>
      <section className="service-hero">
        <div className="service-hero__grid">
          <div className="service-hero__copy">
            <div>
              <div className="stencil">
                <span className="stencil__num">SVC · 02</span>
                <span className="stencil__label">Site cleans</span>
              </div>
              <h1>
                Build done.
                <br />
                <span style={{ color: "var(--accent)" }}>Site spotless.</span>
              </h1>
              <p>
                End-of-build, end-of-trade and pre-handover cleans for
                builders, owner-builders and PMs. Skip-loaded, swept, ready for
                settlement walk or the next trade.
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
                  <path d="M4 26h24M8 26V18l8-12 8 12v8M12 22h8M14 14h4" />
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
          <div className="service-hero__photo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/commercial-interior-demo.jpg"
              alt="Commercial interior cleared and ready for handover"
            />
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
                Most cleans turn around in a day. Bigger jobs we&apos;ll plan in
                stages so trades aren&apos;t tripping over each other.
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

      <section className="full-photo">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/commercial-interior-demo.jpg"
          alt="Commercial fit-out cleared and swept"
        />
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
              <h2>Build wrapping up?</h2>
              <p>Lock the clean in early — better for everyone&apos;s program.</p>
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
