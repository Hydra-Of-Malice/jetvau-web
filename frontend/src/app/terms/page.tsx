import { Metadata } from "next";
import { TermsContent } from "@/components/pages/TermsContent";

export const metadata: Metadata = {
    title: "Terms & Conditions | JetVau Aerospace",
    description: "Terms and conditions for JetVau Aerospace training services.",
};

export default function TermsPage() {
    return <TermsContent />;
}
