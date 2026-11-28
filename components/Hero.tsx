import Link from "next/link";
import Logo from "@/components/Logo";

const Sparkle = ({ className }: { className: string }) => (
  <svg
    className={`hero-sparkle ${className}`}
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <path
      fill="currentColor"
      d="M12 0c.6 6.4 5.6 11.4 12 12-6.4.6-11.4 5.6-12 12-.6-6.4-5.6-11.4-12-12C6.4 11.4 11.4 6.4 12 0Z"
    />
  </svg>
);

export default function Hero() {
  return (
    <section className="hero" id="home">
      {/* Background photo — sits behind the floating navbar */}
      {/* AVIF first (smallest), WebP fallback; phones get the 1200px version */}
      <picture className="hero-bg">
        <source
          media="(max-width: 768px)"
          type="image/avif"
          srcSet="/images/hero-mobile.avif"
        />
        <source
          media="(max-width: 768px)"
          type="image/webp"
          srcSet="/images/hero-mobile.webp"
        />
        <source type="image/avif" srcSet="/images/hero.avif" />
        <img
          src="/images/hero.webp"
          alt="Close-up of a bright, healthy smile"
          width={1672}
          height={941}
          fetchPriority="high"
          decoding="async"
        />
      </picture>
      <div className="hero-fade" aria-hidden="true" />

      <Sparkle className="hero-sparkle-1" />
      <Sparkle className="hero-sparkle-2" />
      <Sparkle className="hero-sparkle-3" />
      <Sparkle className="hero-sparkle-4" />

      <div className="hero-content">
        <p className="hero-eyebrow">
          <span className="hero-dot" aria-hidden="true" />
          Gentle Dentistry
        </p>

        <h1 className="hero-title">
          <span className="hero-line">
            Healthy Smiles
            <Logo className="hero-tooth" priority />
          </span>
          <span className="hero-line">
            Made <em>Simple</em>
          </span>
        </h1>

        <p className="hero-text">
          Modern, comfortable treatment for the whole family, from routine
          check-ups to complete smile makeovers.
        </p>

        <Link href="#contact" className="hero-btn">
          Book a Visit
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
    </section>
  );
}
