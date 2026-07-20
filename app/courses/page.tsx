import Navbar from "../../components/layout/Navbar";
import Courses from "../../components/sections/Courses";

export default function CoursesPage() {
  return (
    <main className="overflow-hidden bg-[#07111C] min-h-screen">
      <Navbar />
      <div className="pt-24">
        <Courses />
      </div>
    </main>
  );
}
