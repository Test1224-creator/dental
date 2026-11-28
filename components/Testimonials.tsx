"use client";

import { useEffect, useState } from "react";
import { unsplash } from "@/lib/unsplash";

// Avatars via the shared helper (AVIF/WebP, sized to display).

// Placeholder reviews: swap in real patient feedback before launch.
const reviews = [
  {
    name: "Hannah Lewis",
    treatment: "Teeth Whitening",
    photo: "1580489944761-15a19d654956",
    text: "I've always been nervous at the dentist, but the team made me feel completely at ease. My smile is brighter than it's been in years.",
  },
  {
    name: "Daniel Ortiz",
    treatment: "Dental Implants",
    photo: "1500648767791-00dcc994a43e",
    text: "Clear explanations at every step and zero surprises on the bill. I can finally eat and laugh without thinking about my missing tooth.",
  },
  {
    name: "Aisha Rahman",
    treatment: "Clear Aligners",
    photo: "1604072366595-e75dc92d6bdc",
    text: "Eight months of aligners and nobody even noticed. The progress check-ins were quick, friendly and always on time.",
  },
  {
    name: "Marcus Webb",
    treatment: "Emergency Visit",
    photo: "1543949806-2c9935e6aa78",
    text: "Cracked a tooth on a Saturday and they fit me in the same morning. Painless, fast, and they called the next day to check on me.",
  },
  {
    name: "Emily Zhang",
    treatment: "Kids' Dentistry",
    photo: "1494790108377-be9c29b29330",
    text: "My two kids used to dread dental visits. Now they ask when they can go back! Patient, playful and wonderfully reassuring staff.",
  },
  {
    name: "James Carter",
    treatment: "Porcelain Veneers",
    photo: "1507003211169-0a1dd7228f2d",
    text: "I was self-conscious about my chipped teeth for years. The veneers look completely natural, and friends keep asking what changed.",
  },
];

const ROTATE_MS = 6000;

const Stars = () => (
  <span className="ts-stars" aria-label="5 out of 5 stars">
    {Array.from({ length: 5 }).map((_, i) => (
      <svg key={i} viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9L12 2.5Z"
        />
      </svg>
    ))}
  </span>
);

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

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  // auto-advance; restarts whenever the review changes
  useEffect(() => {
    if (paused) return;
    const id = setTimeout(
      () => setIndex((i) => (i + 1) % reviews.length),
      ROTATE_MS,
    );
    return () => clearTimeout(id);
  }, [index, paused]);

  const go = (dir: 1 | -1) =>
    setIndex((i) => (i + dir + reviews.length) % reviews.length);

  const r = reviews[index];

  return (
    <section className="ts" id="reviews">
      <div className="ts-inner">
        {/* Left column */}
        <div className="ts-intro">
          <p className="ts-eyebrow">005 — Patient Stories</p>
          <h2 className="ts-title">
            Smiles That <br />
            <em>Speak</em> for Us
          </h2>

          <div className="ts-score">
            <strong>4.9</strong>
            <span>
              <Stars />
              <small>from 2,140+ patient reviews</small>
            </span>
          </div>

          <div className="ts-nav">
            <button type="button" onClick={() => go(-1)} aria-label="Previous review">
              <Arrow dir="left" />
            </button>
            <button
              type="button"
              className="ts-nav-dark"
              onClick={() => go(1)}
              aria-label="Next review"
            >
              <Arrow dir="right" />
            </button>
            <span className="ts-count">
              {String(index + 1).padStart(2, "0")}
              <i>/</i>
              {String(reviews.length).padStart(2, "0")}
            </span>
          </div>
        </div>

        {/* Spotlight card */}
        <div
          className="ts-stage"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <figure className="ts-card" key={index} aria-live="polite">
            <span className="ts-mark" aria-hidden="true">
              &ldquo;
            </span>
            <Stars />
            <blockquote>{r.text}</blockquote>
            <figcaption>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img {...unsplash(r.photo, 44, 44, { crop: "faces" })} alt="" width={44} height={44} />
              <span>
                <strong>{r.name}</strong>
                <span>{r.treatment}</span>
              </span>
              <span className="ts-verified">
                <svg viewBox="0 0 24 24" width="12" height="12" aria-hidden="true">
                  <path
                    d="M5 12.5 10 17l9-10"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                Patient
              </span>
            </figcaption>
          </figure>

          {/* Face picker with progress ring on the active one */}
          <div className="ts-faces" role="tablist" aria-label="Choose a review">
            {reviews.map((p, i) => (
              <button
                key={p.name}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`Review by ${p.name}`}
                className={`ts-face ${i === index ? "is-active" : ""} ${
                  paused ? "is-paused" : ""
                }`}
                style={{ "--dur": `${ROTATE_MS}ms` } as React.CSSProperties}
                onClick={() => setIndex(i)}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  {...unsplash(p.photo, 48, 48, { crop: "faces" })}
                  alt=""
                  width={48}
                  height={48}
                  loading="lazy"
                  decoding="async"
                />
                {i === index && (
                  <svg className="ts-ring" viewBox="0 0 56 56" aria-hidden="true" key={index}>
                    <circle cx="28" cy="28" r="26" />
                  </svg>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
