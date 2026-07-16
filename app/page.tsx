import Navbar from "../components/layout/Navbar";
import Hero from "../components/hero/Hero";
import About from "../components/about/About";

export default function Home() {
  return (
    <main className="overflow-hidden">

      <Navbar />

      <Hero />

      <div className="h-24 bg-[#07111C]" />

      <About />

    </main>
  );
}