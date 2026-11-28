import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Membership from "@/components/Membership";
import OurWorks from "@/components/OurWorks";
import Doctors from "@/components/Doctors";
import BeforeAfter from "@/components/BeforeAfter";
import Testimonials from "@/components/Testimonials";
import Booking from "@/components/Booking";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Membership />
        <OurWorks />
        <Doctors />
        <BeforeAfter />
        <Testimonials />
        <Booking />
      </main>
      <Footer />
    </>
  );
}
