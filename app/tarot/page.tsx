import Navbar from "../../components/layout/Navbar";

export default function TarotPage() {
  return (
    <main className="overflow-hidden bg-[#07111C] min-h-screen">
      <Navbar />
      <div className="pt-32 pb-20 text-center text-white min-h-[60vh] flex flex-col items-center justify-center">
        <h1 className="text-4xl md:text-5xl font-serif text-[#D4AF37] mb-6">Tarot Reading</h1>
        <p className="text-gray-300 max-w-xl mx-auto px-6">Discover insights and guidance through intuitive tarot readings. Content coming soon.</p>
      </div>
    </main>
  );
}
