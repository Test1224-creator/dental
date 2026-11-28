import type { Metadata } from "next";
import { Manrope, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import "@/styles/navbar.css";
import "@/styles/hero.css";
import "@/styles/membership.css";
import "@/styles/ourworks.css";
import "@/styles/doctors.css";
import "@/styles/beforeafter.css";
import "@/styles/testimonials.css";
import "@/styles/booking.css";
import "@/styles/footer.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["600"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Lumident | Gentle, Modern Dental Care",
  description:
    "Lumident is a friendly family dental clinic offering check-ups, whitening, aligners, implants and same-day emergency care.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${jakarta.variable} h-full antialiased`}
    >
      <head>
        {/* Open the connection to Unsplash's image CDN early */}
        <link rel="preconnect" href="https://images.unsplash.com" />
        {/* Start downloading the hero photo right away. type="image/avif"
            means browsers without AVIF skip it and use the WebP fallback. */}
        <link
          rel="preload"
          as="image"
          type="image/avif"
          href="/images/hero.avif"
          media="(min-width: 769px)"
          fetchPriority="high"
        />
        <link
          rel="preload"
          as="image"
          type="image/avif"
          href="/images/hero-mobile.avif"
          media="(max-width: 768px)"
          fetchPriority="high"
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
