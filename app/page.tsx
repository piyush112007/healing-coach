import Navbar from "../components/layout/Navbar";
import Hero from "../components/hero/Hero";
import Services from "../components/services/Services";
import Crystals from "../components/crystals/Crystals";
import FAQ from "../components/faq/FAQ";
import Contact from "../components/contact/Contact";

export default function Home() {
  return (
    <main className="overflow-x-clip bg-[#0f171d] min-h-screen">

      <Navbar />

      <Hero />

      <Services />

      <div className="pt-24 pb-24">
        <Crystals />
      </div>

      <FAQ />

      <Contact />

    </main>
  );
}