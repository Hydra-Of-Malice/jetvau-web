import type { Metadata } from "next";
import { AboutContent } from "@/components/pages/AboutContent";

export const metadata: Metadata = {
    title: "About JetVau Aerospace | Drone Training Institute in Jabalpur",
    description: "Learn about our mission to train world-class drone pilots. JetVau Aerospace is a Govt (DGCA) authorized drone training center in Jabalpur, Madhya Pradesh.",
};

export default function AboutPage() {
    return <AboutContent />;
}
