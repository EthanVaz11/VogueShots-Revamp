import Image from "next/image";
import HeroVideoComponent from "./components/heroVideoBanner";
import OurBrands from "./components/ourBrands";
import TestimonialsSlider from "./components/testimonials";
import Stats from "./components/stats";
import MobileStackCarousel from "./components/stackCard";
import DesktopCardGrid from "./components/cardGrid";
import Navbar from "./components/Navbar";
import Footer from "./components/footer";
import PreviousWorkCarousel from "./components/ourPreviousWork";

export default function Home() {
  return (
    <div>
      <main>
        <Navbar />
        <HeroVideoComponent />
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <OurBrands />
          <TestimonialsSlider />
          <Stats />
          <DesktopCardGrid />
          <PreviousWorkCarousel />
          <MobileStackCarousel />
        </div>
      </main>
      <footer>
        <Footer />
      </footer>
    </div>
  );
}
