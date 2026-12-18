import { Hero } from "@/components/sections/Hero";
import { TrustBar } from "@/components/sections/TrustBar";
import { InstructorTicker } from "@/components/sections/InstructorTicker";
import { Programs } from "@/components/sections/Programs";
import { OtherServices } from "@/components/sections/OtherServices";
import { Motto } from "@/components/sections/Motto";
import { Gallery } from "@/components/sections/Gallery";
import { Location } from "@/components/sections/Location";
import { FinalCTA } from "@/components/sections/FinalCTA";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Hero />
      <TrustBar />
      <InstructorTicker />
      <Programs />
      <OtherServices />
      <Motto />
      <Gallery />
      <Location />
      <FinalCTA />
    </div>
  );
}
