import Hero from "@/components/Hero";
import Expertise from "@/components/Expertise";
import Work from "@/components/Work";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <div className="w-full flex flex-col">
      <Hero />
      <Expertise />
      <Work />
      <Experience />
      <Contact />
    </div>
  );
}
