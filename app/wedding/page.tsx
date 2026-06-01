import Footer from "../components/footer";
import HeroVideoComponent from "../components/heroVideoBanner";
import Navbar from "../components/Navbar";
import OurServices from "../components/ourServices";

export default function WeddingPage() {
  return (
    <div>
      <main>
        <Navbar />
        <HeroVideoComponent />
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <OurServices />
        </div>
      </main>
      <footer>
        <Footer />
      </footer>
    </div>
  );
}
