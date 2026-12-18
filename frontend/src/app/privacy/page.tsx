import type { Metadata } from "next";
import { PrivacyContent } from "@/components/pages/PrivacyContent";

export const metadata: Metadata = {
    title: "Privacy Policy | JetVau Aerospace",
};

export default function PrivacyPage() {
    return <PrivacyContent />;
}
