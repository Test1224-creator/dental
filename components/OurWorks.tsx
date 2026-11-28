"use client";

import { useEffect, useRef, useState } from "react";
import { unsplash } from "@/lib/unsplash";

// Cards are 290x363 CSS px; AVIF/WebP via the shared helper.

const works = [
  {
    id: "1606811971618-4486d14f3f99",
    title: "Check-Ups & Cleaning",
    tag: "Preventive",
    alt: "Dental exam with a mirror and probe",
  },
  {
    id: "1677026010083-78ec7f1b84ed",
    title: "Teeth Whitening",
    tag: "Cosmetic",
    alt: "Close-up of a bright white smile",
  },
  {
    id: "1564420228450-d9a5bc8d6565",
    title: "Clear Aligners",
    tag: "Orthodontics",
    alt: "Hands holding clear dental aligners and a case",
  },
  {
    id: "1593022356769-11f762e25ed9",
    title: "Dental Implants",
    tag: "Restorative",
    alt: "Dental implant model with teeth",
  },
  {
    id: "1588776814546-daab30f310ce",
    title: "Root Canal Care",
    tag: "Endodontics",
    alt: "Two dentists performing a procedure on a patient",
  },
  {
    id: "1588776814546-1ffcf47267a5",
    title: "Digital X-Rays",
    tag: "Diagnostics",
    alt: "Dentist examining dental x-ray scans",
  },
];

const Arrow = ({ dir }: { dir: "left" | "right" }) => (
  <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
    <path
      d={dir === "left" ? "M20 12H5m6-6-6 6 6 6" : "M4 12h15m-6-6 6 6-6 6"}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default function OurWorks() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const update = () => {
      const max = track.scrollWidth - track.clientWidth;
      const p = max > 0 ? track.scrollLeft / max : 0;
      setProgress(p);
      setAtStart(track.scrollLeft < 4);
      setAtEnd(track.scrollLeft > max - 4);
    };
    update();
    track.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      track.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const scroll = (dir: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector<HTMLElement>(".ow-card");
    const step = card ? card.offsetWidth + 18 : 320;
    track.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <section className="ow" id="services">
      <div className="ow-inner">
        <div className="ow-head">
          <div>
            <p className="ow-eyebrow">002 — Our Works</p>
            <h2 className="ow-title">
              A Healthy Smile <br />
              <span>Starts Here</span>
            </h2>
          </div>

          <div className="ow-aside">
            <p className="ow-text">
              From routine cleanings to full smile makeovers, a glimpse of the
              care we deliver every day, with gentle hands and modern tools.
            </p>
            <div className="ow-controls">
              <button
                type="button"
                className="ow-arrow"
                onClick={() => scroll(-1)}
                disabled={atStart}
                aria-label="Previous"
              >
                <Arrow dir="left" />
              </button>
              <button
                type="button"
                className="ow-arrow ow-arrow-dark"
                onClick={() => scroll(1)}
                disabled={atEnd}
                aria-label="Next"
              >
                <Arrow dir="right" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="ow-track" ref={trackRef}>
        {works.map((w, i) => (
          <article className="ow-card" key={w.id}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              {...unsplash(w.id, 290, 363)}
              alt={w.alt}
              width={290}
              height={363}
              loading="lazy"
              decoding="async"
            />
            <span className="ow-num">{String(i + 1).padStart(2, "0")}</span>
            <span className="ow-go" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="14" height="14">
                <path
                  d="M7 17 17 7M9 7h8v8"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <div className="ow-caption">
              <span className="ow-tag">{w.tag}</span>
              <h3 className="ow-card-title">{w.title}</h3>
            </div>
          </article>
        ))}
      </div>

      <div className="ow-inner">
        <div className="ow-progress" aria-hidden="true">
          <span style={{ transform: `scaleX(${0.18 + progress * 0.82})` }} />
        </div>
      </div>
    </section>
  );
}
