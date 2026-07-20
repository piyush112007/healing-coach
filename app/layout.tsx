import type { Metadata } from "next";
import { Inter, Cormorant_Garamond } from "next/font/google";
import Footer from "../components/layout/Footer";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://healingcoach.com"),

  title: {
    default: "Healing Coach Bhanupriya",
    template: "%s | Healing Coach Bhanupriya",
  },

  description:
    "Experience Reiki Healing, Tarot Guidance, Meditation and Holistic Wellness through personalised healing sessions and transformational learning.",

  keywords: [
    "Reiki",
    "Healing",
    "Meditation",
    "Tarot",
    "Wellness",
    "Spiritual Coach",
    "Holistic Healing",
    "Bhanupriya",
  ],

  authors: [
    {
      name: "Healing Coach Bhanupriya",
    },
  ],

  creator: "Healing Coach Bhanupriya",

  openGraph: {
    title: "Healing Coach Bhanupriya",
    description:
      "Luxury Reiki Healing & Spiritual Wellness Platform",
    type: "website",
    locale: "en_US",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`
          ${inter.variable}
          ${cormorant.variable}
          bg-[#07111C]
          text-white
          antialiased
          overflow-x-clip
          selection:bg-[#D4AF37]/30
          selection:text-black
        `}
      >
        <div className="fixed top-0 left-0 w-[500px] h-[500px] bg-[#D4AF37]/15 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2 pointer-events-none z-0" />
        <div className="fixed bottom-0 right-0 w-[600px] h-[600px] bg-blue-900/10 rounded-full blur-[120px] translate-x-1/3 translate-y-1/3 pointer-events-none z-0" />
        <div className="relative z-10">
          {children}
        </div>
        <Footer />
      </body>
    </html>
  );
}
