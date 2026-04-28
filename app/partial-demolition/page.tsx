import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Partial demolition · Mike's Demolition · Brunswick",
  description:
    "Partial demolition, internal strip-outs, wall removals, garages and rear extensions. Surgical work next to retained structure across Melbourne's north and west.",
};

const scopeItems = [
  "Internal strip-outs — kitchens, bathrooms, fixtures, linings, flooring back to frame.",
  "Wall removal with engineer-spec propping and beam install coordination.",
  "Garages, carports, rear extensions and outdoor structures.",
  "Fire and water-damage make-safes — quickly, then properly.",
  "Asbestos identification and licensed-removalist coordination.",
  "Permits, neighbour notifications and council coordination handled.",
  "Skip drop-off, swap-outs and waste disposal sorted to recycling and tip.",
  "Final sweep — site handed back broom-clean, ready for the next trade.",
];

const faqs = [
  {
    q: "Do I need a permit for internal demolition?",
    a: "Sometimes. Most internal strip-outs don't, but anything structural — load-bearing walls, anything affecting the building envelope — does. I'll tell you what's needed during the quote and either handle it or point you to your building surveyor.",
  },
  {
    q: "What about asbestos?",
    a: "Anything pre-1990 gets treated as suspect until tested. I'm not a licensed asbestos removalist for friable material, but I work with people who are and will coordinate the testing, removal and clearance certificate as part of the job.",
  },
  {
    q: "How long do partial demos usually take?",
    a: "Most jobs are two to five days on site. A single wall removal might be a day; a full internal strip-out of a three-bedroom house is usually a week including skip swap-outs.",
  },
  {
    q: "Can you work next to occupied homes?",
    a: "Yes — most of my work is in tight Brunswick / Coburg / Footscray streets next to live neighbours. I'll talk to them before the noisy days, dust-control as needed, and keep the footpath clear.",
  },
  {
    q: "How do you quote?",
    a: "Site visit where I can, photos and a phone call where I can't. Fixed quote in writing — no day rates, no surprises. Variations only if you change scope.",
  },
];

export default function PartialDemolitionPage() {
  return (
    <>
      <section className="service-hero">
        <div className="service-hero__grid">
          <div className="service-hero__copy">
            <div>
              <div className="stencil">
                <span className="stencil__num">SVC · 01</span>
                <span className="stencil__label">Partial demolition</span>
              </div>
              <h1>
                Walls down.
                <br />
                <span style={{ color: "var(--accent)" }}>House intact.</span>
              </h1>
              <p>
                Internal strip-outs, wall removals, garages, rear extensions
                and fire-damage make-safes. Surgical work — next to retained
                structure, neighbours and live services.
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
                  <path d="M4 28h24M6 28V14h8v14M14 28V8h12v20M18 14h4M18 19h4M18 24h4" />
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
              src="/assets/partial-demo-structural.jpg"
              alt="Partial demolition with structural propping in place"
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
                Most jobs come in around two to five days on site, fully
                cleared and broom-clean by the end.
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
          src="/assets/partial-demo-structural.jpg"
          alt="Inside a partial demolition project, structural beam visible"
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
              <h2>Got a partial demo?</h2>
              <p>
                Send me a few photos and the address. I&apos;ll come back same
                week with a fixed quote.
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
