"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const SERVICE_PATHS = [
  "/services",
  "/partial-demolition",
  "/site-cleans",
  "/rubbish-removal",
  "/bin-hire",
];

export function Header() {
  const pathname = usePathname() || "/";
  const [navOpen, setNavOpen] = useState(false);
  const [groupOpen, setGroupOpen] = useState(false);

  const isCurrent = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href;
  const servicesActive = SERVICE_PATHS.includes(pathname);

  const handleGroupClick = (e: React.MouseEvent) => {
    if (window.matchMedia("(max-width: 960px)").matches) {
      e.preventDefault();
      setGroupOpen((v) => !v);
    }
  };

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link className="brand" href="/">
          <span className="brand__mark">M·D</span>
          <span className="brand__text">Mike&apos;s Demolition</span>
        </Link>
        <nav className={`nav${navOpen ? " is-open" : ""}`} aria-label="Primary">
          <Link href="/" className={isCurrent("/") ? "is-current" : undefined}>
            Home
          </Link>
          <div className={`nav-group${groupOpen ? " is-open" : ""}`}>
            <Link
              href="/services"
              onClick={handleGroupClick}
              className={servicesActive ? "is-current" : undefined}
            >
              Services <span className="nav-group__caret" aria-hidden="true" />
            </Link>
            <div className="nav-dropdown">
              <Link href="/services">
                <span className="num">·</span>All services
              </Link>
              <Link href="/partial-demolition">
                <span className="num">01</span>Partial demolition
              </Link>
              <Link href="/site-cleans">
                <span className="num">02</span>Site cleans
              </Link>
              <Link href="/rubbish-removal">
                <span className="num">03</span>Rubbish removal
              </Link>
              <Link href="/bin-hire">
                <span className="num">04</span>Bin hire
              </Link>
            </div>
          </div>
          <Link
            href="/gallery"
            className={isCurrent("/gallery") ? "is-current" : undefined}
          >
            Gallery
          </Link>
          <Link
            href="/contact"
            className={isCurrent("/contact") ? "is-current" : undefined}
          >
            Contact
          </Link>
        </nav>
        <a className="header-call" href="tel:0410645147">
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
          <span>0410 645 147</span>
        </a>
        <button
          className="menu-toggle"
          aria-label="Toggle menu"
          onClick={() => setNavOpen((v) => !v)}
        >
          {navOpen ? "Close" : "Menu"}
        </button>
      </div>
    </header>
  );
}
