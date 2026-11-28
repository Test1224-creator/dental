import Link from "next/link";
import { unsplash } from "@/lib/unsplash";

// Avatars: 44px display size, AVIF/WebP via the shared helper.

const members = [
  { id: "1580489944761-15a19d654956", name: "Member Sarah" },
  { id: "1500648767791-00dcc994a43e", name: "Member James" },
  { id: "1604336732494-d8386c7029e3", name: "Member Andre" },
  { id: "1494790108377-be9c29b29330", name: "Member Emily" },
];

const Sparkle = () => (
  <svg className="mb-sparkle" viewBox="0 0 24 24" aria-hidden="true">
    <path
      fill="currentColor"
      d="M12 0c.5 6.6 5.4 11.5 12 12-6.6.5-11.5 5.4-12 12-.5-6.6-5.4-11.5-12-12C6.6 11.5 11.5 6.6 12 0Z"
    />
  </svg>
);

export default function Membership() {
  return (
    <section className="mb" id="membership">
      <div className="mb-inner">
        <div className="mb-top">
          <div>
            <p className="mb-eyebrow">001 — Membership Plan</p>
            <h2 className="mb-title">
              Dental Care Your <br />
              Whole Family Can Afford
            </h2>
            <p className="mb-sub">
              Simple yearly plans that keep every smile in your home healthy
            </p>
          </div>

          <div className="mb-cta">
            <div className="mb-avatars" aria-label="Over 2,000 happy members">
              {members.map((m) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={m.id}
                  {...unsplash(m.id, 44, 44, { crop: "faces" })}
                  alt={m.name}
                  width={44}
                  height={44}
                  loading="lazy"
                  decoding="async"
                />
              ))}
              <span className="mb-avatar-plus" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="20" height="20">
                  <path
                    d="M12 5v14M5 12h14"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </div>

            <Link href="#contact" className="mb-btn">
              Become a Member
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                <path
                  d="M4 12h15m-6-6 6 6-6 6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
          </div>
        </div>

        <div className="mb-cards">
          <article className="mb-card mb-card-light">
            <Sparkle />
            <p className="mb-stat">75%</p>
            <p className="mb-card-text">
              Member Savings: Save 25% – 75% on Preventive Care, Including
              Check-Ups, Professional Cleanings, and Digital X-Rays.
            </p>
          </article>

          <article className="mb-card mb-card-dark">
            <Sparkle />
            <p className="mb-stat">35%</p>
            <p className="mb-card-text">
              Bonus Member Perks: Save 35% on Every Other Treatment, From
              Cosmetic Whitening to Restorative and Specialist Procedures.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
