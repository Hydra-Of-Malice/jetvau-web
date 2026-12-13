import type { Metadata } from "next";
import { ContactContent } from "@/components/pages/ContactContent";

export const metadata: Metadata = {
    title: "Contact JetVau Aerospace | Drone Training Jabalpur",
    description: "Visit our Govt (DGCA) authorized training center in Jabalpur. Contact us for course details, fees, EMI options and upcoming batches.",
};

export default function ContactPage() {
    return <ContactContent />;
}
