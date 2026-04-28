import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Gallery · Mike's Demolition",
  description:
    "Recent demolition, site clean and rubbish removal jobs across Brunswick and Melbourne's north and west.",
};

type GalleryItem = {
  src?: string;
  alt?: string;
  label: string;
  tag: string;
  tall?: boolean;
};

const items: GalleryItem[] = [
  {
    src: "/assets/hero-mike-bobcat.jpg",
    alt: "Mike on a bobcat",
    label: "Brunswick · backyard clear",
    tag: "04 · 2026",
    tall: true,
  },
  {
    src: "/assets/partial-demo-structural.jpg",
    alt: "Partial demo with structural propping",
    label: "Footscray · partial demo",
    tag: "04 · 2026",
  },
  {
    src: "/assets/commercial-interior-demo.jpg",
    alt: "Commercial interior cleared",
    label: "Coburg · commercial strip-out",
    tag: "03 · 2026",
  },
  {
    src: "/assets/mike-site-selfie.jpg",
    alt: "Mike on site",
    label: "Pascoe Vale · estate clear",
    tag: "03 · 2026",
  },
  { label: "Reservoir · end-of-build", tag: "03 · 2026", tall: true },
  { label: "Essendon · skip · 6m³", tag: "02 · 2026" },
  { label: "Brunswick West · garage", tag: "02 · 2026" },
  { label: "Coburg · kitchen strip", tag: "02 · 2026" },
];

export default function GalleryPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container wide">
          <div className="stencil">
            <span className="stencil__num">05</span>
            <span className="stencil__label">Gallery</span>
          </div>
          <h1>
            The work.
            <br />
            <span className="accent">Up close.</span>
          </h1>
          <p>
            A handful of recent jobs across Brunswick and surrounds. More
            photos coming as the new ones come in.
          </p>
        </div>
      </section>
      <div className="hazard reverse thin" />

      <section className="section section--dark">
        <div className="container wide">
          <div className="gallery-grid">
            {items.map((item, i) => (
              <figure
                key={i}
                className={`gallery-item${item.tall ? " tall" : ""}`}
              >
                <div className="gallery-item__img">
                  {item.src ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={item.src} alt={item.alt ?? ""} />
                  ) : (
                    <div className="gallery-item__placeholder">
                      Photo coming
                    </div>
                  )}
                </div>
                <figcaption>
                  <span className="label">{item.label}</span>
                  <span className="tag">{item.tag}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section
        className="section section--dark"
        style={{ padding: "64px 0", borderTop: "1px solid var(--line)" }}
      >
        <div className="container wide">
          <div className="cta-strip">
            <div>
              <h2>See something similar?</h2>
              <p>Send through your job and I&apos;ll have a look.</p>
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
