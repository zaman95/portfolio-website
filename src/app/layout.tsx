import type { Metadata } from "next";
import { Poppins, Roboto_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const poppins = Poppins({
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
  variable: "--font-poppins",
});

const robotoMono = Roboto_Mono({
  weight: ["100", "200", "300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-roboto-mono",
});

export const metadata: Metadata = {
  title: "Zaman Iqbal - Senior Software Engineer | Frontend & Apps",
  description:
    "Senior Software Engineer building scalable web applications across healthcare, enterprise SaaS, and e-commerce.",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://github.com/zaman95",
    title: "Zaman Iqbal - Senior Software Engineer | Frontend & Apps",
    description:
      "Senior Software Engineer building scalable web applications across healthcare, enterprise SaaS, and e-commerce.",
    siteName: "Zaman Iqbal",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${robotoMono.variable} antialiased`}
    >
      <body className="min-h-screen flex flex-col font-sans overflow-x-hidden scroll-smooth bg-[#0f0f0f] text-white">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
