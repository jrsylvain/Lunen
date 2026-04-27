import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import About from "@/components/About";
import Quote from "@/components/Quote";
import MusicCatalogue from "@/components/MusicCatalogue";
import Languages from "@/components/Languages";
import StreamingPlatforms from "@/components/StreamingPlatforms";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Nav />
      <Hero />
      <Marquee />
      <About />
      <Quote />
      <MusicCatalogue />
      <Languages />
      <StreamingPlatforms />
      <Footer />
    </main>
  );
}
