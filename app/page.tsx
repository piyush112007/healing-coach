import Navbar from "../components/layout/Navbar";
import Hero from "../components/hero/Hero";
import Crystals from "../components/crystals/Crystals";
import Services from "../components/services/Services";

export default function Home() {
  return (
    <main className="overflow-hidden">

      <Navbar />

      <Hero />

      {/* <div className="h-24 bg-[#07111C]" /> */}

      <Crystals />
      
      <Services />

    </main>
  );
}