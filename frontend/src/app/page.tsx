import { Hero } from "@/components/sections/Hero";
import { TrustBar } from "@/components/sections/TrustBar";
import { FeaturedCourses } from "@/components/sections/FeaturedCourses";
import { WhyUs } from "@/components/sections/WhyUs";
import { Instructors } from "@/components/sections/Instructors";
import { InstructorTicker } from "@/components/sections/InstructorTicker";
import { Offerings } from "@/components/sections/Offerings";
import { Testimonials } from "@/components/sections/Testimonials";
import { FinalCTA } from "@/components/sections/FinalCTA";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Hero />
      <TrustBar />
      <InstructorTicker />
      <FeaturedCourses />
      <Offerings />
      <WhyUs />
      <Instructors />
      <Testimonials />
      <FinalCTA />
    </div>
  );
}
