import Navbar from "../../components/layout/Navbar";
import Crystals from "../../components/crystals/Crystals";

export default function CrystalsPage() {
  return (
    <main className="overflow-hidden bg-[#07111C] min-h-screen">
      <Navbar />
      <div className="pt-24 pb-24">
        <Crystals />
      </div>
    </main>
  );
}
