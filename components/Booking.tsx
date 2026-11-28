"use client";

import { useEffect, useState } from "react";

const treatments = [
  "Check-Up",
  "Cleaning",
  "Whitening",
  "Aligners",
  "Implants",
  "Emergency",
];

const slots = ["Morning", "Afternoon", "Evening"];

// Opening hours: [open, close] in 24h, by weekday (0 = Sunday)
const hours: Record<number, [number, number] | null> = {
  0: null,
  1: [9, 19],
  2: [9, 19],
  3: [9, 19],
  4: [9, 19],
  5: [9, 19],
  6: [10, 16],
};

const schedule = [
  { day: "Mon – Fri", time: "9:00 AM – 7:00 PM" },
  { day: "Saturday", time: "10:00 AM – 4:00 PM" },
  { day: "Sunday", time: "Closed" },
];

function useOpenNow() {
  // computed after mount so server and client markup match
  const [open, setOpen] = useState<boolean | null>(null);
  useEffect(() => {
    const check = () => {
      const now = new Date();
      const h = hours[now.getDay()];
      const t = now.getHours() + now.getMinutes() / 60;
      setOpen(!!h && t >= h[0] && t < h[1]);
    };
    check();
    const id = setInterval(check, 60_000);
    return () => clearInterval(id);
  }, []);
  return open;
}

const Icon = ({ d }: { d: string }) => (
  <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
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

export default function Booking() {
  const open = useOpenNow();
  const [treatment, setTreatment] = useState("Check-Up");
  const [slot, setSlot] = useState("Morning");
  const [sent, setSent] = useState(false);
  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // No backend yet: show the confirmation state.
    setSent(true);
  };

  return (
    <section className="bk" id="contact">
      <div className="bk-inner">
        <div className="bk-panel">
          {/* Left: info */}
          <div className="bk-info">
            <p className="bk-eyebrow">006 — Book a Visit</p>
            <h2 className="bk-title">
              Your Smile Deserves <br />
              <em>a Visit</em>
            </h2>
            <p className="bk-text">
              Pick a treatment and a time that suits you. We&apos;ll call back
              within one working hour to confirm your appointment.
            </p>

            <div className="bk-hours">
              <div className="bk-hours-head">
                <span>Opening hours</span>
                {open !== null && (
                  <span className={`bk-status ${open ? "is-open" : ""}`}>
                    <i aria-hidden="true" />
                    {open ? "Open now" : "Closed now"}
                  </span>
                )}
              </div>
              <ul>
                {schedule.map((s) => (
                  <li key={s.day}>
                    <span>{s.day}</span>
                    <span>{s.time}</span>
                  </li>
                ))}
              </ul>
            </div>

            <ul className="bk-contacts">
              <li>
                <span className="bk-ic">
                  <Icon d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Zm0-9a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" />
                </span>
                <span>
                  <small>Visit us</small>
                  248 Bright Avenue, Suite 3
                </span>
              </li>
              <li>
                <span className="bk-ic">
                  <Icon d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.24 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1Z" />
                </span>
                <a href="tel:+13784737781">
                  <small>Call us</small>
                  +1 378 473 7781
                </a>
              </li>
              <li>
                <span className="bk-ic">
                  <Icon d="M4 6h16v12H4zM4 7l8 6 8-6" />
                </span>
                <a href="mailto:hello@lumident.com">
                  <small>Email</small>
                  hello@lumident.com
                </a>
              </li>
            </ul>
          </div>

          {/* Right: form */}
          <div className="bk-form-wrap">
            {sent ? (
              <div className="bk-done" role="status">
                <span className="bk-done-ic">
                  <Icon d="M5 12.5 10 17l9-10" />
                </span>
                <h3>Request received!</h3>
                <p>
                  Thanks for booking a <strong>{treatment}</strong> in the{" "}
                  <strong>{slot.toLowerCase()}</strong>. Our team will call you
                  shortly to confirm.
                </p>
                <button
                  type="button"
                  className="bk-link"
                  onClick={() => setSent(false)}
                >
                  Book another visit
                </button>
              </div>
            ) : (
              <form className="bk-form" onSubmit={onSubmit}>
                <h3 className="bk-form-title">Request an appointment</h3>

                <div className="bk-row">
                  <label className="bk-field">
                    <span>Full name</span>
                    <input type="text" name="name" placeholder="Jane Cooper" required />
                  </label>
                  <label className="bk-field">
                    <span>Phone</span>
                    <input type="tel" name="phone" placeholder="+1 000 000 0000" required />
                  </label>
                </div>

                <fieldset className="bk-group">
                  <legend>Treatment</legend>
                  <div className="bk-chips">
                    {treatments.map((t) => (
                      <button
                        type="button"
                        key={t}
                        className={`bk-chip ${treatment === t ? "is-active" : ""}`}
                        aria-pressed={treatment === t}
                        onClick={() => setTreatment(t)}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </fieldset>

                <div className="bk-row">
                  <label className="bk-field">
                    <span>Preferred date</span>
                    <input
                      type="date"
                      name="date"
                      required
                      onFocus={(e) => {
                        // block past dates (set on focus to avoid SSR mismatch)
                        e.currentTarget.min = new Date().toISOString().split("T")[0];
                      }}
                    />
                  </label>
                  <fieldset className="bk-group">
                    <legend>Time of day</legend>
                    <div className="bk-seg">
                      {slots.map((s) => (
                        <button
                          type="button"
                          key={s}
                          className={slot === s ? "is-active" : ""}
                          aria-pressed={slot === s}
                          onClick={() => setSlot(s)}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </fieldset>
                </div>

                <label className="bk-field">
                  <span>Notes (optional)</span>
                  <textarea
                    name="notes"
                    rows={2}
                    placeholder="Anything we should know before your visit?"
                  />
                </label>

                <button type="submit" className="bk-submit">
                  Confirm Request
                  <Icon d="M4 12h15m-6-6 6 6-6 6" />
                </button>
                <p className="bk-note">
                  No payment needed now · Free rescheduling
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
