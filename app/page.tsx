import Navbar from "../components/layout/Navbar";
import Hero from "../components/hero/Hero";
import FAQ from "../components/faq/FAQ";

export default function Home() {
  return (
    <main className="overflow-x-clip bg-[#07111C] min-h-screen">

      <Navbar />

      <Hero />

      <FAQ />

    </main>
  );
}
