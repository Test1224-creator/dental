"use client";

import { useEffect, useRef, useState } from "react";
import { unsplash } from "@/lib/unsplash";

// Compare frame is at most ~800x440 CSS px; AVIF/WebP via the shared helper.

const cases = [
  {
    key: "whitening",
    name: "Teeth Whitening",
    time: "1 visit · 60 min",
    id: "1769559893692-c6d0623bf8e4",
    text: "Professional in-chair whitening lifts years of coffee and tea stains, up to 8 shades brighter in a single session.",
    stats: [
      { v: "8", l: "Shades brighter" },
      { v: "60", l: "Minutes" },
    ],
  },
  {
    key: "veneers",
    name: "Porcelain Veneers",
    time: "2 visits · 2 weeks",
    id: "1664529842504-5743d286ec1b",
    text: "Ultra-thin custom veneers reshape chipped, uneven or worn teeth into a natural, symmetrical smile that lasts.",
    stats: [
      { v: "15+", l: "Years lifespan" },
      { v: "0.5", l: "mm thin" },
    ],
  },
  {
    key: "aligners",
    name: "Clear Aligners",
    time: "6–12 months",
    id: "1678473882249-6378b6e12241",
    text: "Nearly invisible aligners gently move crowded or gapped teeth into place, with no metal brackets or wires.",
    stats: [
      { v: "22h", l: "Daily wear" },
      { v: "6–12", l: "Months" },
    ],
  },
  {
    key: "implants",
    name: "Dental Implants",
    time: "3–6 months",
    id: "1790574341016-249c9985c79a",
    text: "Titanium implants with lifelike crowns replace missing teeth so you can eat, speak and smile with confidence.",
    stats: [
      { v: "98%", l: "Success rate" },
      { v: "25+", l: "Years lifespan" },
    ],
  },
];

export default function BeforeAfter() {
  const [active, setActive] = useState(0);
  const [pos, setPos] = useState(50);
  const [hinting, setHinting] = useState(false);
  const frameRef = useRef<HTMLDivElement>(null);
  const hinted = useRef(false);

  // One gentle sweep the first time the slider scrolls into view,
  // so visitors notice it can be dragged.
  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || hinted.current) return;
        hinted.current = true;
        setHinting(true);
        const steps = [32, 68, 50];
        steps.forEach((p, i) => setTimeout(() => setPos(p), 300 + i * 650));
        setTimeout(() => setHinting(false), 300 + steps.length * 650);
        io.disconnect();
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const c = cases[active];

  return (
    <section className="ba" id="results">
      <div className="ba-inner">
        <div className="ba-head">
          <div>
            <p className="ba-eyebrow">004 — Smile Transformations</p>
            <h2 className="ba-title">
              See the <em>Difference</em>
            </h2>
          </div>
          <p className="ba-lead">
            Drag the handle to compare. Small changes, made with care, add up
            to a smile you&apos;ll want to show off.
          </p>
        </div>

        <div className="ba-body">
          {/* Treatment tabs */}
          <div className="ba-side">
            <div className="ba-tabs" role="tablist" aria-label="Treatments">
              {cases.map((t, i) => (
                <button
                  key={t.key}
                  type="button"
                  role="tab"
                  aria-selected={active === i}
                  className={`ba-tab ${active === i ? "is-active" : ""}`}
                  onClick={() => {
                    setActive(i);
                    setPos(50);
                  }}
                >
                  <span className="ba-tab-num">{String(i + 1).padStart(2, "0")}</span>
                  <span className="ba-tab-txt">
                    <strong>{t.name}</strong>
                    <span>{t.time}</span>
                  </span>
                  <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
                    <path
                      d="M4 12h15m-6-6 6 6-6 6"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              ))}
            </div>

            <div className="ba-detail" key={c.key}>
              <p>{c.text}</p>
              <div className="ba-stats">
                {c.stats.map((s) => (
                  <div key={s.l}>
                    <strong>{s.v}</strong>
                    <span>{s.l}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Compare slider */}
          <div
            className={`ba-frame ${hinting ? "is-hinting" : ""}`}
            ref={frameRef}
            style={{ "--pos": `${pos}%` } as React.CSSProperties}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              key={`after-${c.key}`}
              className="ba-img ba-after"
              {...unsplash(c.id, 780, 440)}
              alt={`${c.name}: after treatment`}
              width={780}
              height={440}
              loading="lazy"
              decoding="async"
              draggable={false}
            />
            <div className="ba-before-wrap" aria-hidden="true">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                key={`before-${c.key}`}
                className="ba-img ba-before"
                {...unsplash(c.id, 780, 440)}
                alt=""
                width={780}
                height={440}
                loading="lazy"
                decoding="async"
                draggable={false}
              />
            </div>

            <span className="ba-label ba-label-before">Before</span>
            <span className="ba-label ba-label-after">After</span>
            <span className="ba-sim">Simulated preview · results vary</span>

            <div className="ba-handle" aria-hidden="true">
              <span>
                <svg viewBox="0 0 24 24" width="16" height="16">
                  <path
                    d="m9 6-6 6 6 6M15 6l6 6-6 6"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </div>

            <input
              className="ba-range"
              type="range"
              min={0}
              max={100}
              step={0.5}
              value={pos}
              onChange={(e) => {
                setHinting(false);
                setPos(Number(e.target.value));
              }}
              aria-label="Compare before and after"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
