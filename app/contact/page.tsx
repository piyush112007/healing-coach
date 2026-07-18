import Navbar from "../../components/layout/Navbar";
import Contact from "../../components/sections/Contact";

export default function ContactPage() {
  return (
    <main className="overflow-hidden bg-[#07111C] min-h-screen">
      <Navbar />
      <div className="pt-24">
        <Contact />
      </div>
    </main>
  );
}
