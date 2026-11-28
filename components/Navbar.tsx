"use client";

import Link from "next/link";
import { useState } from "react";
import Logo from "@/components/Logo";

const links = [
  { label: "Home", href: "/" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Doctors", href: "#doctors" },
  { label: "Contact", href: "#contact" },
];

const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" width="13" height="13" aria-hidden="true">
    <path
      fill="currentColor"
      d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1.02l-2.2 2.2Z"
    />
  </svg>
);

const ArrowIcon = () => (
  <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
    <path
      d="M7 17 17 7M9 7h8v8"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("Home");

  return (
    <header className="nb-header">
      <nav className="nb-nav">
        <Link href="/" className="nb-logo" aria-label="Lumident home">
          <Logo priority />
        </Link>

        <span className="nb-divider" aria-hidden="true" />

        <ul className="nb-links">
          {links.map((l) => (
            <li key={l.label}>
              <Link
                href={l.href}
                className={active === l.label ? "nb-active" : undefined}
                aria-current={active === l.label ? "page" : undefined}
                onClick={() => setActive(l.label)}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className={`nb-menu-btn ${open ? "nb-menu-open" : ""}`}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <span />
          <span />
        </button>

        <div className="nb-right">
          <a href="tel:+13784737781" className="nb-phone">
            <span className="nb-phone-icon">
              <PhoneIcon />
            </span>
            +1 378 473 7781
          </a>
          <Link href="#contact" className="nb-contact-btn">
            Contact Us
            <span className="nb-contact-arrow">
              <ArrowIcon />
            </span>
          </Link>
        </div>
      </nav>

      <div className={`nb-dropdown ${open ? "nb-dropdown-open" : ""}`}>
        <ul>
          {links.map((l) => (
            <li key={l.label}>
              <Link
                href={l.href}
                className={active === l.label ? "nb-active" : undefined}
                onClick={() => {
                  setActive(l.label);
                  setOpen(false);
                }}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="nb-dropdown-footer">
          <a href="tel:+13784737781" className="nb-phone">
            <span className="nb-phone-icon">
              <PhoneIcon />
            </span>
            +1 378 473 7781
          </a>
          <Link
            href="#contact"
            className="nb-contact-btn"
            onClick={() => setOpen(false)}
          >
            Contact Us
            <span className="nb-contact-arrow">
              <ArrowIcon />
            </span>
          </Link>
        </div>
      </div>
    </header>
  );
}
