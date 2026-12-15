import type { Metadata } from "next";
import { Instructors } from "@/components/sections/Instructors";

export const metadata: Metadata = {
    title: "Instructors | JetVau Aerospace",
    description: "Meet the instructors at JetVau Aerospace, a Govt (DGCA) authorized drone training center in Jabalpur.",
};

export default function InstructorsPage() {
    return (
        <div className="min-h-[60vh]">
            <Instructors asPage />
        </div>
    );
}
