import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

const PhoneIcon = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="square"
  >
    <path d="M5 4h4l2 5-3 2a12 12 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
  </svg>
);

const ArrowIcon = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
  >
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

const services = [
  {
    num: "01",
    href: "/partial-demolition",
    title: "Partial demolition",
    body: "Internal strip-outs, wall removal, garages, rear extensions, fire-damage make-safes. Surgical work next to retained structure.",
    icon: (
      <svg
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="square"
      >
        <path d="M4 28h24M6 28V14h8v14M14 28V8h12v20M18 14h4M18 19h4M18 24h4" />
      </svg>
    ),
  },
  {
    num: "02",
    href: "/site-cleans",
    title: "Site cleans",
    body: "End-of-build, end-of-trade and pre-handover cleans. Skip-loaded, swept, ready for the next crew or settlement walk.",
    icon: (
      <svg
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="square"
      >
        <path d="M4 26h24M8 26V18l8-12 8 12v8M12 22h8M14 14h4" />
      </svg>
    ),
  },
  {
    num: "03",
    href: "/rubbish-removal",
    title: "Rubbish removal",
    body: "Single load to whole-house clear-outs. Garages, deceased estates, hoarders, builder leftovers. Sorted and disposed of correctly.",
    icon: (
      <svg
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="square"
      >
        <path d="M2 22h6l4-4h12v6H2zM14 18V8h8M18 8V4h6v4M22 18l-2-10" />
      </svg>
    ),
  },
  {
    num: "04",
    href: "/bin-hire",
    title: "Bin hire",
    body: "2m³ to 9m³ skips, dropped where you need them. Mixed waste, clean fill, hardwaste — flexible swap-outs on long jobs.",
    icon: (
      <svg
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="square"
      >
        <path d="M4 10h24l-2 16H6zM10 6h12l2 4H8zM12 14v8M16 14v8M20 14v8" />
      </svg>
    ),
  },
];

const jobs = [
  {
    date: "28.04.26",
    suburb: "Brunswick",
    service: "Partial demo",
    desc: "Rear extension strip-out, hardwood floor lift, two days. Skip swap-out mid-job.",
  },
  {
    date: "22.04.26",
    suburb: "Coburg",
    service: "Site clean",
    desc: "Post-render clean, two-storey townhouse. Builder's settlement walk the next morning.",
  },
  {
    date: "15.04.26",
    suburb: "Pascoe Vale",
    service: "Rubbish removal",
    desc: "Deceased estate, full house plus garage. Sorted to charity, recycling and tip.",
  },
  {
    date: "09.04.26",
    suburb: "Footscray",
    service: "Partial demo",
    desc: "Internal wall removal, kitchen strip, propping coordinated with structural eng.",
  },
  {
    date: "02.04.26",
    suburb: "Essendon",
    service: "Bin hire",
    desc: "6m³ skip, mixed waste, week-long owner-builder bathroom reno.",
  },
  {
    date: "26.03.26",
    suburb: "Reservoir",
    service: "Site clean",
    desc: "End-of-build, four units. Final sweep through interior plus driveway and verges.",
  },
];

const badges = [
  {
    top: "Fully insured",
    bot: "Public liability",
    icon: (
      <svg
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="square"
      >
        <path d="M16 4l10 4v8c0 7-4 11-10 12-6-1-10-5-10-12V8z" />
        <path d="M11 16l4 4 6-7" />
      </svg>
    ),
  },
  {
    top: "EPA compliant",
    bot: "Disposal & recycling",
    icon: (
      <svg
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="square"
      >
        <path d="M4 26h24M8 26V12l8-6 8 6v14M12 26v-8h8v8M14 14h4" />
      </svg>
    ),
  },
  {
    top: "25+ years",
    bot: "On the tools since 1999",
    icon: (
      <svg
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="square"
      >
        <circle cx="16" cy="16" r="12" />
        <path d="M16 8v8l5 3" />
      </svg>
    ),
  },
  {
    top: "Direct line",
    bot: "Same-week quotes",
    icon: (
      <svg
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="square"
      >
        <path d="M5 4h4l2 5-3 2a12 12 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
      </svg>
    ),
  },
];

export default function Home() {
  return (
    <>
      <div className="hazard" />
      <Header />

      {/* HERO */}
      <section className="hero">
        <div className="hero__grid">
          <div className="hero__copy">
            <div>
              <div className="stencil">
                <span className="stencil__num">EST. 1999</span>
                <span className="stencil__label">3 hubs · Melbourne</span>
              </div>
              <h1 className="hero__title">
                Hard work.
                <br />
                <span className="accent">Done right.</span>
              </h1>
              <p className="hero__lede">
                Owner-operated demolition out of Brunswick, Point Cook and
                South Yarra. Partial demolition, site cleans, rubbish removal
                and bin hire across Melbourne. 25+ years on the tools — Mike&apos;s
                on every job.
              </p>
            </div>
            <div className="hero__cta">
              <a className="btn btn--primary" href="tel:0410645147">
                <PhoneIcon />
                Call Mike · 0410 645 147
              </a>
              <Link className="btn btn--ghost" href="/contact">
                Get a quote
                <ArrowIcon />
              </Link>
            </div>
          </div>
          <div className="hero__photo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/hero-mike-bobcat.jpg"
              alt="Mike on a bobcat at a Brunswick demolition site"
            />
            <span className="hero__stamp">On-site / Brunswick</span>
          </div>
        </div>
        <div className="hero__strip">
          <span>3,500+ jobs completed</span>
          <span>EPA-compliant disposal</span>
          <span>Owner-operated · Mike on every job</span>
          <span>25+ years</span>
          <span>Brunswick · Point Cook · South Yarra</span>
        </div>
      </section>
      <div className="hazard reverse thin" />

      {/* SERVICES */}
      <section className="section section--paper">
        <div className="container wide">
          <div className="section-head">
            <div className="eyebrow">
              <span className="rule" />
              <span>The work · 01</span>
            </div>
            <h2>
              Four things.
              <br />
              Done properly.
            </h2>
            <p>
              Partial demolition, site cleans, rubbish removal and bin hire.
              We don&apos;t subcontract — Mike runs every job from quote to
              broom-clean handover.
            </p>
          </div>

          <div className="services-grid">
            {services.map((s) => (
              <Link key={s.num} className="service-card" href={s.href}>
                <div className="service-card__head">
                  <span className="service-card__num">{s.num}</span>
                  <span className="service-card__icon">{s.icon}</span>
                </div>
                <div className="service-card__body">
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </div>
                <span className="service-card__more">
                  Detail
                  <ArrowIcon />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="section section--lg section--dark">
        <div className="container wide">
          <div className="about">
            <div className="about__photo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/mike-site-selfie.jpg" alt="Mike on site" />
            </div>
            <div>
              <div className="eyebrow">
                <span className="rule" />
                <span>The operator · 02</span>
              </div>
              <h2>
                Mike runs every job.
                <br />
                That&apos;s the whole pitch.
              </h2>
              <p>
                I started swinging a hammer in 1999 and never quite put it
                down. The business stayed small on purpose — me, my gear, and
                the crew when a job needs extra hands.
              </p>
              <p>
                You get my number, you get my time, and you get the work I&apos;d
                do on my own house. No call centre, no foreman who&apos;s never
                been on site, no surprises on the invoice.
              </p>
              <div className="stats">
                <div className="stat">
                  <div className="stat__value">25+</div>
                  <div className="stat__label">Years on tools</div>
                </div>
                <div className="stat">
                  <div className="stat__value">3,500+</div>
                  <div className="stat__label">Jobs completed</div>
                </div>
                <div className="stat">
                  <div className="stat__value">100%</div>
                  <div className="stat__label">EPA compliant</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* RECENT JOBS */}
      <section className="section section--paper jobs">
        <div className="container wide">
          <div className="section-head">
            <div className="eyebrow" style={{ color: "var(--ink)" }}>
              <span
                className="rule"
                style={{ background: "var(--ink)" }}
              />
              <span>The log · 03</span>
            </div>
            <h2>
              Recent jobs.
              <br />
              Last 60 days.
            </h2>
            <p>
              A snapshot of what&apos;s been through the yard. Names off,
              addresses off, work the same.
            </p>
          </div>
          <div className="jobs-list">
            {jobs.map((j) => (
              <div className="job" key={j.date + j.suburb}>
                <span className="job__date">{j.date}</span>
                <span className="job__suburb">{j.suburb}</span>
                <span className="job__service">{j.service}</span>
                <span className="job__desc">{j.desc}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TRUST */}
      <section className="section section--sm section--inset">
        <div className="container wide">
          <div className="badges">
            {badges.map((b) => (
              <div className="badge" key={b.top}>
                <span className="badge__icon">{b.icon}</span>
                <div>
                  <div className="badge__top">{b.top}</div>
                  <div className="badge__bot">{b.bot}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section section--paper">
        <div className="container narrow">
          <div className="section-head">
            <div className="eyebrow" style={{ color: "var(--ink)" }}>
              <span
                className="rule"
                style={{ background: "var(--ink)" }}
              />
              <span>From the trade · 04</span>
            </div>
            <h2>
              Word of mouth.
              <br />
              Mostly.
            </h2>
            <p style={{ gridColumn: "auto" }}>
              A couple of recent notes from builders and homeowners. We don&apos;t
              chase reviews — they turn up when the work&apos;s right.
            </p>
          </div>
          <figure className="testimonial">
            <blockquote>
              &ldquo;Mike&apos;s our first call for partial demo. He&apos;s tidy, he&apos;s
              quick, and he leaves the site so clean our trades think we hired
              a different crew.&rdquo;
            </blockquote>
            <figcaption>
              <span className="rule" />
              <strong>Sam K.</strong> · Builder, Coburg
            </figcaption>
          </figure>
          <figure className="testimonial">
            <blockquote>
              &ldquo;Quoted Tuesday, on site Thursday, gone by Friday. The
              neighbours actually asked who he was — they wanted his number
              too.&rdquo;
            </blockquote>
            <figcaption>
              <span className="rule" />
              <strong>Anna T.</strong> · Owner-builder, Pascoe Vale
            </figcaption>
          </figure>
        </div>
      </section>

      {/* CTA */}
      <section className="section section--dark" style={{ padding: "80px 0" }}>
        <div className="container wide">
          <div className="cta-strip">
            <div>
              <h2>
                Got a job?
                <br />
                Tell me about it.
              </h2>
              <p>
                Photos, address, rough scope. I&apos;ll come back with a fixed
                quote — usually same week.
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

      <div className="hazard" />
      <Footer />
    </>
  );
}
