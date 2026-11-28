"use client";

import Link from "next/link";
import { useState } from "react";
import Logo from "@/components/Logo";

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "Membership", href: "#membership" },
  { label: "Services", href: "#services" },
  { label: "Doctors", href: "#doctors" },
  { label: "Results", href: "#results" },
  { label: "Reviews", href: "#reviews" },
];

const treatments = [
  "Check-Ups & Cleaning",
  "Teeth Whitening",
  "Clear Aligners",
  "Dental Implants",
  "Porcelain Veneers",
  "Emergency Care",
];

const socials = [
  {
    label: "Instagram",
    d: "M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4Zm5 5a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm5.5-1.5h.01",
  },
  {
    label: "Facebook",
    d: "M14 8h3V4h-3a4 4 0 0 0-4 4v2H8v4h2v7h4v-7h3l1-4h-4V8Z",
  },
  {
    label: "X",
    d: "M4 4l16 16M20 4 4 20",
  },
  {
    label: "LinkedIn",
    d: "M5 9v11M5 5v.01M10 20v-6a3 3 0 0 1 6 0v6M10 9v11",
  },
];

const Icon = ({ d, size = 16 }: { d: string; size?: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
    <path
      d={d}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default function Footer() {
  const [subscribed, setSubscribed] = useState(false);

  return (
    <footer className="ft">
      <div className="ft-inner">
        <div className="ft-grid">
          {/* Brand */}
          <div className="ft-brand">
            <Link href="#home" className="ft-logo" aria-label="Lumident home">
              <Logo />
              <span>Lumident</span>
            </Link>
            <p>
              Gentle, modern dentistry for the whole family, with clear
              advice, fair prices and a team that genuinely cares.
            </p>
            <div className="ft-socials">
              {socials.map((s) => (
                <a key={s.label} href="#" aria-label={s.label}>
                  <Icon d={s.d} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <nav className="ft-col" aria-label="Quick links">
            <h3>Explore</h3>
            <ul>
              {quickLinks.map((l) => (
                <li key={l.label}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="ft-col">
            <h3>Treatments</h3>
            <ul>
              {treatments.map((t) => (
                <li key={t}>
                  <Link href="#services">{t}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact + newsletter */}
          <div className="ft-col ft-contact">
            <h3>Get in touch</h3>
            <ul>
              <li>
                <Icon d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Zm0-9a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" />
                248 Bright Avenue, Suite 3
              </li>
              <li>
                <Icon d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.24 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1Z" />
                <a href="tel:+13784737781">+1 378 473 7781</a>
              </li>
              <li>
                <Icon d="M4 6h16v12H4zM4 7l8 6 8-6" />
                <a href="mailto:hello@lumident.com">hello@lumident.com</a>
              </li>
            </ul>

            <form
              className="ft-news"
              onSubmit={(e) => {
                e.preventDefault();
                // No backend yet: just show the thank-you state.
                setSubscribed(true);
              }}
            >
              {subscribed ? (
                <p className="ft-news-done" role="status">
                  <Icon d="M5 12.5 10 17l9-10" size={14} />
                  Thanks! Smile tips are on their way.
                </p>
              ) : (
                <>
                  <label htmlFor="ft-email">Monthly smile tips</label>
                  <div className="ft-news-row">
                    <input
                      id="ft-email"
                      type="email"
                      placeholder="Your email"
                      required
                    />
                    <button type="submit" aria-label="Subscribe">
                      <Icon d="M4 12h15m-6-6 6 6-6 6" />
                    </button>
                  </div>
                </>
              )}
            </form>
          </div>
        </div>

        <div className="ft-bottom">
          {/* Static year: reading new Date() during render breaks prerendering
              with cacheComponents enabled. Update yearly. */}
          <p>© 2026 Lumident Dental. All rights reserved.</p>
          <div className="ft-legal">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <button
              type="button"
              className="ft-top"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            >
              Back to top
              <Icon d="M12 19V5m-6 6 6-6 6 6" size={14} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
