import Link from "next/link";
import { FaYoutube, FaInstagram, FaMapMarkerAlt, FaPhoneAlt, FaHeart } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#07111C]  border-t border-white/5 mt-20 relative overflow-hidden font-sans">
      <div className="relative z-10 mx-auto w-full" style={{ paddingLeft: '2rem', padding: '3rem' }}>

        {/* Top Section */}
        <div className="grid grid-cols-1  lg:grid-cols-12 gap-16 lg:gap-10 xl:gap-16 mb-32 " style={{ marginBottom: '2rem' }}>

          {/* Column 1: Brand & Info (Takes up 4 cols) */}
          <div className="lg:col-span-4 xl:col-span-4 lg:pr-12">
            <h2 className="text-[36px] xl:text-[42px] font-bold text-white leading-[1.15] tracking-tight">
              Bhanupriya
              <br />
              <span className="text-[#D4AF37]">Healing Coach</span>
            </h2>
            <p className="text-gray-400 text-[17px] leading-[2] " style={{ marginTop: '2rem' }}>
              Every individual deserves love, care, healing, and a brighter future. Together we create opportunities that transform lives and build stronger, spiritually awakened communities.
            </p>
          </div>

          {/* Column 2: Quick Links (Takes up 2 cols) */}
          <div className="lg:col-span-2 xl:col-span-2">
            <h3 className="text-[22px] font-bold text-white tracking-wide"
              style={{ marginBottom: '2rem' }}>Quick Links</h3>
            <ul className="flex flex-col gap-4 mt-8 text-[17px] text-gray-400 items-start">
              <li>
                <Link href="/" className="group relative inline-block pb-1 hover:!text-[#D4AF37] transition-colors">
                  Home
                  <span className="absolute left-0 -bottom-0.5 h-[1px] w-0 bg-[#D4AF37] transition-all duration-300 group-hover:w-full" />
                </Link>
              </li>
              <li>
                <Link href="/about" className="group relative inline-block pb-1 hover:!text-[#D4AF37] transition-colors">
                  About
                  <span className="absolute left-0 -bottom-0.5 h-[1px] w-0 bg-[#D4AF37] transition-all duration-300 group-hover:w-full" />
                </Link>
              </li>
              <li>
                <Link href="/#services" className="group relative inline-block pb-1 hover:!text-[#D4AF37] transition-colors">
                  Services
                  <span className="absolute left-0 -bottom-0.5 h-[1px] w-0 bg-[#D4AF37] transition-all duration-300 group-hover:w-full" />
                </Link>
              </li>
              <li>
                <Link href="/#courses" className="group relative inline-block pb-1 hover:!text-[#D4AF37] transition-colors">
                  Courses
                  <span className="absolute left-0 -bottom-0.5 h-[1px] w-0 bg-[#D4AF37] transition-all duration-300 group-hover:w-full" />
                </Link>
              </li>
              <li>
                <Link href="/#tarot" className="group relative inline-block pb-1 hover:!text-[#D4AF37] transition-colors">
                  Tarot
                  <span className="absolute left-0 -bottom-0.5 h-[1px] w-0 bg-[#D4AF37] transition-all duration-300 group-hover:w-full" />
                </Link>
              </li>
              <li>
                <Link href="/#crystals" className="group relative inline-block pb-1 hover:!text-[#D4AF37] transition-colors">
                  Crystals
                  <span className="absolute left-0 -bottom-0.5 h-[1px] w-0 bg-[#D4AF37] transition-all duration-300 group-hover:w-full" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Get Involved (Takes up 3 cols) */}
          <div className="lg:col-span-3 xl:col-span-3">
            <h3 className="text-[22px] font-bold text-white tracking-wide"
              style={{ marginBottom: '2rem' }}>Get Involved</h3>
            <ul className="flex flex-col gap-4 mt-8 text-[17px] text-gray-400 items-start">
              <li>
                <Link href="#" className="group relative inline-block pb-1 hover:!text-[#D4AF37] transition-colors">
                  Reiki Healing
                  <span className="absolute left-0 -bottom-0.5 h-[1px] w-0 bg-[#D4AF37] transition-all duration-300 group-hover:w-full" />
                </Link>
              </li>
              <li>
                <Link href="#" className="group relative inline-block pb-1 hover:!text-[#D4AF37] transition-colors">
                  Tarot Divination
                  <span className="absolute left-0 -bottom-0.5 h-[1px] w-0 bg-[#D4AF37] transition-all duration-300 group-hover:w-full" />
                </Link>
              </li>
              <li>
                <Link href="#" className="group relative inline-block pb-1 hover:!text-[#D4AF37] transition-colors">
                  Spiritual Mentorship
                  <span className="absolute left-0 -bottom-0.5 h-[1px] w-0 bg-[#D4AF37] transition-all duration-300 group-hover:w-full" />
                </Link>
              </li>
            </ul>

          </div>

          {/* Column 4: Legal (Takes up 3 cols) */}
          <div className="lg:col-span-3 xl:col-span-3">
            <h3 className="text-[22px] font-bold text-white tracking-wide"
              style={{ marginBottom: '2rem' }}>Legal</h3>
            <ul className="flex flex-col gap-4 mt-8 text-[17px] text-gray-400 items-start">
              <li>
                <Link href="#" className="group relative inline-block pb-1 hover:!text-[#D4AF37] transition-colors">
                  Privacy Policy
                  <span className="absolute left-0 -bottom-0.5 h-[1px] w-0 bg-[#D4AF37] transition-all duration-300 group-hover:w-full" />
                </Link>
              </li>
              <li>
                <Link href="#" className="group relative inline-block pb-1 hover:!text-[#D4AF37] transition-colors">
                  Terms & Conditions
                  <span className="absolute left-0 -bottom-0.5 h-[1px] w-0 bg-[#D4AF37] transition-all duration-300 group-hover:w-full" />
                </Link>
              </li>
              <li>
                <Link href="#" className="group relative inline-block pb-1 hover:!text-[#D4AF37] transition-colors">
                  Cancellation Policy
                  <span className="absolute left-0 -bottom-0.5 h-[1px] w-0 bg-[#D4AF37] transition-all duration-300 group-hover:w-full" />
                </Link>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Section */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6" style={{ paddingTop: '1rem' }}>
          <p className="text-gray-500 text-[15px] text-center md:text-left" >
            © 2026 Bhanupriya Healing Coach. All Rights Reserved.
          </p>

          <p className="text-gray-400 text-[15px] flex items-center justify-center gap-2  tracking-widest">
            MADE WITH <FaHeart className="text-[#D4AF37] uppercase" /> BY
            <a href="https://www.antilabs.in/" target="_blank" rel="noopener noreferrer" className="font-bold text-white hover:!text-[#D4AF37] transition-colors tracking-normal  text-[17px]">
              AntiLabs
            </a>
          </p>

          <div className="flex gap-6 text-gray-400">
            <a href="#" className="hover:!text-[#D4AF37] transition-colors"><FaYoutube size={20} /></a>
            <a href="#" className="hover:!text-[#D4AF37] transition-colors"><FaInstagram size={20} /></a>
            <a href="#" className="hover:!text-[#D4AF37] transition-colors"><FaMapMarkerAlt size={20} /></a>
            <a href="#" className="hover:!text-[#D4AF37] transition-colors"><FaPhoneAlt size={20} /></a>
          </div>
        </div>

      </div>
    </footer>
  );
}
