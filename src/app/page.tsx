import SmoothScroll from "@/components/providers/SmoothScroll";
import Cursor from "@/components/ui/Cursor";
import ScrollProgress from "@/components/ui/ScrollProgress";
import Preloader from "@/components/ui/Preloader";
import Navbar from "@/components/ui/Navbar";
import Hero from "@/components/sections/Hero";
import Marquee from "@/components/sections/Marquee";
import Features from "@/components/sections/Features";
import Showcase from "@/components/sections/Showcase";
import ViewerSection from "@/components/sections/ViewerSection";
import Collection from "@/components/sections/Collection";
import Story from "@/components/sections/Story";
import Configurator from "@/components/sections/Configurator";
import TryOn from "@/components/sections/TryOn";
import Testimonials from "@/components/sections/Testimonials";
import Booking from "@/components/sections/Booking";
import Footer from "@/components/sections/Footer";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "JewelryStore",
  name: "Aurelia Maison",
  description:
    "Ultra-premium luxury gold rings and diamond jewelry. Crafted for Eternity.",
  slogan: "Crafted for Eternity",
  priceRange: "$$$$",
  image: "/og.jpg",
  brand: { "@type": "Brand", name: "Aurelia" },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Preloader />
      <Cursor />
      <ScrollProgress />
      <SmoothScroll>
        <Navbar />
        <main>
          <Hero />
          <Marquee />
          <Features />
          <Showcase />
          <ViewerSection />
          <Collection />
          <Story />
          <Configurator />
          <TryOn />
          <Testimonials />
          <Booking />
        </main>
        <Footer />
      </SmoothScroll>
    </>
  );
}
