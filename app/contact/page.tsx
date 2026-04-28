import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact · Mike's Demolition · Brunswick",
  description:
    "Get in touch with Mike for a quote on partial demolition, site cleans, rubbish removal or bin hire across Brunswick, Point Cook, South Yarra and surrounds.",
};

const h2Style = {
  fontFamily: "var(--display)",
  fontSize: 40,
  fontWeight: 800,
  letterSpacing: "-0.02em",
  margin: "24px 0 32px",
  textTransform: "uppercase" as const,
};

export default function ContactPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container wide">
          <div className="stencil">
            <span className="stencil__num">06</span>
            <span className="stencil__label">Contact</span>
          </div>
          <h1>
            Tell me about
            <br />
            <span className="accent">the job.</span>
          </h1>
          <p>
            Photos, address, rough idea of the work. I&apos;ll come back same
            week with a fixed quote.
          </p>
        </div>
      </section>
      <div className="hazard reverse thin" />

      <section className="section section--paper">
        <div className="container wide">
          <div className="contact-grid">
            <div>
              <div className="eyebrow" style={{ color: "var(--ink)" }}>
                <span className="rule" style={{ background: "var(--ink)" }} />
                <span>Direct line · 01</span>
              </div>
              <h2 style={h2Style}>Reach Mike.</h2>

              <a className="contact-detail" href="tel:0410645147">
                <span className="contact-detail__icon">
                  <svg
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="square"
                  >
                    <path d="M5 4h4l2 5-3 2a12 12 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
                  </svg>
                </span>
                <div>
                  <div className="contact-detail__label">Phone</div>
                  <div className="contact-detail__value">0410 645 147</div>
                </div>
              </a>

              <a
                className="contact-detail"
                href="mailto:mike@mikesdemolition.com.au"
              >
                <span className="contact-detail__icon">
                  <svg
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="square"
                  >
                    <rect x="3" y="5" width="18" height="14" />
                    <path d="M3 7l9 6 9-6" />
                  </svg>
                </span>
                <div>
                  <div className="contact-detail__label">Email</div>
                  <div className="contact-detail__value contact-detail__value--sm">
                    mike@mikesdemolition<wbr />.com.au
                  </div>
                </div>
              </a>

              <div className="contact-detail">
                <span className="contact-detail__icon">
                  <svg
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="square"
                  >
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 7v5l3 2" />
                  </svg>
                </span>
                <div>
                  <div className="contact-detail__label">Hours</div>
                  <div className="contact-detail__hours">
                    Mon–Fri · 6:30am – 6pm
                    <br />
                    Sat · 7am – 2pm
                    <br />
                    Sun · Emergency only
                  </div>
                </div>
              </div>

              <div className="contact-detail">
                <span className="contact-detail__icon">
                  <svg
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="square"
                  >
                    <path d="M12 22s7-7 7-12a7 7 0 0 0-14 0c0 5 7 12 7 12z" />
                    <circle cx="12" cy="10" r="2.5" />
                  </svg>
                </span>
                <div>
                  <div className="contact-detail__label">Yard</div>
                  <div className="contact-detail__hours">
                    Brunswick · Point Cook · South Yarra
                    <br />
                    Servicing greater Melbourne
                  </div>
                </div>
              </div>
            </div>

            <div>
              <div className="eyebrow" style={{ color: "var(--ink)" }}>
                <span className="rule" style={{ background: "var(--ink)" }} />
                <span>Send a job · 02</span>
              </div>
              <h2 style={{ ...h2Style, margin: "24px 0 16px" }}>
                Quote request.
              </h2>
              <p
                style={{
                  color: "var(--ink-soft-dark)",
                  fontSize: 15,
                  lineHeight: 1.6,
                  margin: "0 0 16px",
                }}
              >
                For photos and bigger detail, just email — easier than a
                contact form.
              </p>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      <section className="section section--dark">
        <div className="container wide">
          <div className="map-block">
            <div>
              <div className="eyebrow">
                <span className="rule" />
                <span>Where I work · 03</span>
              </div>
              <h2>
                Three hubs.
                <br />
                One Melbourne.
              </h2>
              <p>
                Crews running out of Brunswick, Point Cook and South Yarra —
                covering everything from the inner north and CBD to the
                western suburbs and bayside. Most of greater Melbourne is in
                reach.
              </p>
              <p
                style={{
                  marginTop: 24,
                  fontSize: 13,
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  color: "var(--accent)",
                  fontFamily: "var(--display)",
                  fontWeight: 700,
                }}
              >
                Service radius · 25km from each hub
              </p>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr",
                  gap: 8,
                  marginTop: 24,
                  fontFamily: "var(--display)",
                  fontSize: 11,
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  fontWeight: 600,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                  }}
                >
                  <span
                    style={{
                      width: 10,
                      height: 10,
                      background: "var(--accent)",
                      borderRadius: "50%",
                      flexShrink: 0,
                    }}
                  />
                  <span>Brunswick · 3056 · north &amp; inner-east</span>
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                  }}
                >
                  <span
                    style={{
                      width: 10,
                      height: 10,
                      background: "var(--accent)",
                      borderRadius: "50%",
                      flexShrink: 0,
                    }}
                  />
                  <span>Point Cook · 3030 · west &amp; bayside</span>
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                  }}
                >
                  <span
                    style={{
                      width: 10,
                      height: 10,
                      background: "var(--accent)",
                      borderRadius: "50%",
                      flexShrink: 0,
                    }}
                  />
                  <span>South Yarra · 3141 · CBD &amp; south-east</span>
                </div>
              </div>
            </div>

            <div className="map-svg">
              <span className="map-svg__corner map-svg__corner--top">
                N ↑
              </span>
              <span className="map-svg__corner map-svg__corner--bottom">
                Greater Melbourne
              </span>
              <svg
                viewBox="0 0 600 450"
                style={{ width: "100%", height: "100%", display: "block" }}
              >
                <defs>
                  <pattern
                    id="grid"
                    width="30"
                    height="30"
                    patternUnits="userSpaceOnUse"
                  >
                    <path
                      d="M 30 0 L 0 0 0 30"
                      fill="none"
                      stroke="rgba(244,239,224,0.06)"
                      strokeWidth="1"
                    />
                  </pattern>
                </defs>
                <rect width="600" height="450" fill="url(#grid)" />

                {/* Bay outline */}
                <path
                  d="M 230 320 Q 200 360 220 410 L 380 430 Q 420 380 410 330 Q 380 310 320 315 Q 270 318 230 320 Z"
                  fill="rgba(60,90,140,0.08)"
                  stroke="rgba(244,239,224,0.18)"
                  strokeWidth="1"
                />
                <text
                  x="320"
                  y="385"
                  fontFamily="Archivo, sans-serif"
                  fontSize="10"
                  letterSpacing="2"
                  fill="rgba(244,239,224,0.32)"
                  textAnchor="middle"
                >
                  PORT PHILLIP BAY
                </text>

                {/* Service radii */}
                <circle
                  cx="365"
                  cy="155"
                  r="135"
                  fill="rgba(245,197,24,0.05)"
                  stroke="rgba(245,197,24,0.55)"
                  strokeWidth="1"
                  strokeDasharray="4 4"
                />
                <circle
                  cx="155"
                  cy="280"
                  r="135"
                  fill="rgba(245,197,24,0.05)"
                  stroke="rgba(245,197,24,0.55)"
                  strokeWidth="1"
                  strokeDasharray="4 4"
                />
                <circle
                  cx="430"
                  cy="245"
                  r="135"
                  fill="rgba(245,197,24,0.05)"
                  stroke="rgba(245,197,24,0.55)"
                  strokeWidth="1"
                  strokeDasharray="4 4"
                />

                <g fontFamily="Archivo, sans-serif" letterSpacing="0.5">
                  <circle cx="365" cy="155" r="8" fill="#f5c518" />
                  <circle cx="365" cy="155" r="3" fill="#0a0a0a" />
                  <text
                    x="378"
                    y="148"
                    fill="#f5c518"
                    fontWeight="800"
                    fontSize="11"
                  >
                    BRUNSWICK
                  </text>
                  <text
                    x="378"
                    y="162"
                    fill="rgba(244,239,224,0.55)"
                    fontSize="9"
                    fontWeight="600"
                  >
                    HQ · 3056
                  </text>

                  <circle cx="155" cy="280" r="8" fill="#f5c518" />
                  <circle cx="155" cy="280" r="3" fill="#0a0a0a" />
                  <text
                    x="168"
                    y="273"
                    fill="#f5c518"
                    fontWeight="800"
                    fontSize="11"
                  >
                    POINT COOK
                  </text>
                  <text
                    x="168"
                    y="287"
                    fill="rgba(244,239,224,0.55)"
                    fontSize="9"
                    fontWeight="600"
                  >
                    HUB · 3030
                  </text>

                  <circle cx="430" cy="245" r="8" fill="#f5c518" />
                  <circle cx="430" cy="245" r="3" fill="#0a0a0a" />
                  <text
                    x="443"
                    y="238"
                    fill="#f5c518"
                    fontWeight="800"
                    fontSize="11"
                  >
                    SOUTH YARRA
                  </text>
                  <text
                    x="443"
                    y="252"
                    fill="rgba(244,239,224,0.55)"
                    fontSize="9"
                    fontWeight="600"
                  >
                    HUB · 3141
                  </text>

                  <g
                    fill="rgba(244,239,224,0.65)"
                    fontSize="9"
                    fontWeight="600"
                  >
                    <circle cx="380" cy="105" r="2.5" />
                    <text x="388" y="108">RESERVOIR</text>
                    <circle cx="350" cy="200" r="2.5" />
                    <text x="358" y="203">CARLTON</text>
                    <circle cx="320" cy="170" r="2.5" />
                    <text x="305" y="173" textAnchor="end">
                      ESSENDON ·
                    </text>
                    <circle cx="395" cy="195" r="2.5" />
                    <text x="403" y="198">FITZROY</text>

                    <circle cx="190" cy="215" r="2.5" />
                    <text x="198" y="218">FOOTSCRAY</text>
                    <circle cx="115" cy="225" r="2.5" />
                    <text x="108" y="228" textAnchor="end">
                      WERRIBEE ·
                    </text>
                    <circle cx="220" cy="320" r="2.5" />
                    <text x="228" y="323">ALTONA</text>
                    <circle cx="140" cy="335" r="2.5" />
                    <text x="132" y="338" textAnchor="end">
                      HOPPERS · X ·
                    </text>

                    <circle cx="475" cy="215" r="2.5" />
                    <text x="483" y="218">RICHMOND</text>
                    <circle cx="465" cy="290" r="2.5" />
                    <text x="473" y="293">ST KILDA</text>
                    <circle cx="510" cy="245" r="2.5" />
                    <text x="518" y="248">PRAHRAN</text>
                    <circle cx="500" cy="190" r="2.5" />
                    <text x="508" y="193">HAWTHORN</text>
                    <circle cx="540" cy="305" r="2.5" />
                    <text x="548" y="308">CAULFIELD</text>
                  </g>

                  <rect
                    x="395"
                    y="218"
                    width="6"
                    height="6"
                    fill="rgba(244,239,224,0.4)"
                  />
                  <text
                    x="405"
                    y="225"
                    fill="rgba(244,239,224,0.4)"
                    fontSize="9"
                    fontWeight="700"
                  >
                    CBD
                  </text>
                </g>

                <text
                  x="300"
                  y="35"
                  textAnchor="middle"
                  fontFamily="Archivo, sans-serif"
                  fontSize="10"
                  letterSpacing="3"
                  fill="rgba(244,239,224,0.45)"
                  fontWeight="700"
                >
                  25KM COVERAGE · 3 HUBS
                </text>
              </svg>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
