import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import OurStory from "@/components/OurStory";
import Reviews from "@/components/Reviews";
import HoursLocation from "@/components/HoursLocation";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Services />
      <OurStory />
      <Reviews />
      <HoursLocation />
      <Footer />
    </main>
  );
}
