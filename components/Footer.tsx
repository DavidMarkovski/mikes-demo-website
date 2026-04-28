import Link from "next/link";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container wide">
        <div className="footer-grid">
          <div className="footer-blurb">
            <Link className="brand" href="/">
              <span className="brand__mark">M·D</span>
              <span className="brand__text">Mike&apos;s Demolition</span>
            </Link>
            <p>
              Owner-operated demolition, site cleans, rubbish and bin hire.
              Brunswick, Point Cook, South Yarra and surrounds. Small jobs,
              done properly.
            </p>
          </div>
          <div>
            <h4>Services</h4>
            <Link href="/partial-demolition">Partial demolition</Link>
            <Link href="/site-cleans">Site cleans</Link>
            <Link href="/rubbish-removal">Rubbish removal</Link>
            <Link href="/bin-hire">Bin hire</Link>
          </div>
          <div>
            <h4>Site</h4>
            <Link href="/">Home</Link>
            <Link href="/services">Services</Link>
            <Link href="/gallery">Gallery</Link>
            <Link href="/contact">Contact</Link>
          </div>
          <div>
            <h4>Reach Mike</h4>
            <a href="tel:0410645147">0410 645 147</a>
            <a href="mailto:mike@mikesdemolition.com.au">
              mike@mikesdemolition.com.au
            </a>
            <Link href="/contact">Mon–Sat · 6:30am–6pm</Link>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Mike&apos;s Demolition · Brunswick VIC</span>
          <span>ABN placeholder · Fully insured</span>
        </div>
      </div>
    </footer>
  );
}
