import Link from "next/link";
import { unsplash } from "@/lib/unsplash";

// Circles are 120px; AVIF/WebP via the shared helper.

type Doctor = {
  kind: "doctor";
  id: string;
  name: string;
  role: string;
  focus?: [number, number, number];
};
type Stat = { kind: "stat"; value: string; label: string; tone: string };
type Tile = Doctor | Stat;

const tiles: Tile[] = [
  // Row 1
  { kind: "doctor", id: "1594824476967-48c8b964273f", name: "Dr. Sofia Ramirez", role: "Hygienist" },
  { kind: "doctor", id: "1622253692010-333f2da6031d", name: "Dr. Marcus Allen", role: "Oral Surgeon" },
  { kind: "doctor", id: "1713865467253-ce0ac8477d34", name: "Dr. Elena Rossi", role: "Endodontist", focus: [0.5, 0.28, 2.2] },
  { kind: "doctor", id: "1612349317150-e413f6a5b16d", name: "Dr. Arjun Mehta", role: "Orthodontist" },
  // Row 2
  { kind: "doctor", id: "1770134223774-13b735e29201", name: "Dr. Grace Kim", role: "Periodontist" },
  { kind: "doctor", id: "1637059824899-a441006a6875", name: "Dr. Omar Haddad", role: "Endodontist" },
  { kind: "doctor", id: "1678695972687-033fa0bdbac9", name: "Dr. Amara Okafor", role: "General Dentist" },
  { kind: "doctor", id: "1758691463582-11aea602cd4a", name: "Dr. Ethan Brooks", role: "Implantologist" },
  // Row 3 (fades out)
  { kind: "doctor", id: "1645066928295-2506defde470", name: "Dr. Noah Bennett", role: "General Dentist", focus: [0.5, 0.22, 2.6] },
  { kind: "doctor", id: "1706565029539-d09af5896340", name: "Dr. Mira Haddad", role: "Orthodontist" },
  { kind: "doctor", id: "1622253694238-3b22139576c6", name: "Dr. Diego Santos", role: "Oral Surgeon" },
  { kind: "stat", value: "+", label: "Join our team", tone: "cream" },
];

export default function Doctors() {
  return (
    <section className="dr" id="doctors">
      <div className="dr-inner">
        <div className="dr-head">
          <div>
            <p className="dr-eyebrow">003 — Our Specialists</p>
            <h2 className="dr-title">
              Gentle Hands, <br />
              <em>Expert</em> Care
            </h2>
          </div>

          <div className="dr-aside">
            <p className="dr-text">
              Meet the dentists behind every confident smile, a friendly team
              that makes each visit calm, clear and comfortable.
            </p>
            <Link href="#contact" className="dr-btn">
              Book an Appointment
              <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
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

        <ul className="dr-grid">
          {tiles.map((t, i) =>
            t.kind === "doctor" ? (
              <li className="dr-tile dr-doc" key={t.id} tabIndex={0}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  {...unsplash(t.id, 120, 120, { crop: "faces", focus: t.focus })}
                  alt={`${t.name}, ${t.role}`}
                  width={120}
                  height={120}
                  loading="lazy"
                  decoding="async"
                />
                <span className="dr-card">
                  <strong>{t.name}</strong>
                  <span>{t.role}</span>
                </span>
              </li>
            ) : (
              <li className={`dr-tile dr-stat dr-${t.tone}`} key={`stat-${i}`}>
                <strong>{t.value}</strong>
                <span>{t.label}</span>
              </li>
            ),
          )}
        </ul>
      </div>
    </section>
  );
}
