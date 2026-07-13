import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import PartnerMarquee from "./components/PartnerMarquee";
import Collections from "./components/Collections";
import FeaturedProducts from "./components/FeaturedProducts";
import About from "./components/About";
import Gallery from "./components/Gallery";
import Testimonials from "./components/Testimonials";
import CtaFooter from "./components/CtaFooter";
import CallButton from "./components/CallButton";

function App() {
  return (
    <div className="min-h-screen bg-white font-body">
      <Navbar />
      <Hero />
      <PartnerMarquee />
      <Collections />
      <FeaturedProducts />
      <About />
      <Gallery />
      <Testimonials />
      <CtaFooter />
      <CallButton />
    </div>
  );
}

export default App;
