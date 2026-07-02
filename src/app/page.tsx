import Nav from "@/components/Nav";
import Hero from "@/components/sections/Hero";
import Philosophy from "@/components/sections/Philosophy";
import Drinks from "@/components/sections/Drinks";
import Space from "@/components/sections/Space";
import Gallery from "@/components/sections/Gallery";
import Process from "@/components/sections/Process";
import Visit from "@/components/sections/Visit";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Philosophy />
        <Drinks />
        <Space />
        <Gallery />
        <Process />
        <Visit />
      </main>
      <Footer />
    </>
  );
}
