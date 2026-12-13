"use client";

import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { ArrowRight } from "lucide-react";
import { useLang } from "@/contexts/LanguageContext";
import { OFFER_LABEL, OFFER_LABEL_HI } from "@/lib/constants";

export function FinalCTA() {
    const { tr } = useLang();

    return (
        <section className="py-24 bg-secondary relative overflow-hidden">
            {/* Pattern overlay */}
            <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle, #fff 1px, transparent 1px)", backgroundSize: "30px 30px" }}></div>

            <div className="container relative z-10 text-center text-white">
                <h2 className="text-4xl md:text-5xl font-bold mb-6">
                    {tr("Ready to launch your career?", "अपना करियर शुरू करने के लिए तैयार हैं?")}
                </h2>
                <p className="text-xl opacity-90 mb-4 max-w-2xl mx-auto">
                    {tr(
                        "Admissions open for the upcoming batch. Secure your spot in the fastest-growing industry.",
                        "आने वाले बैच के लिए एडमिशन खुले हैं। सबसे तेज़ी से बढ़ती इंडस्ट्री में अपनी सीट सुरक्षित करें।"
                    )}
                </p>
                <p className="text-lg font-semibold mb-10">{tr(OFFER_LABEL, OFFER_LABEL_HI)}</p>

                <div className="flex flex-col sm:flex-row justify-center gap-4">
                    <Button size="lg" className="bg-white text-secondary hover:bg-slate-100 border-none" asChild>
                        <Link href="/courses">
                            {tr("Get certified", "सर्टिफिकेट पाएं")} <ArrowRight className="ml-2" aria-hidden="true" />
                        </Link>
                    </Button>
                    <Button variant="outline" size="lg" className="border-white text-white hover:bg-white/10 hover:text-white" asChild>
                        <Link href="/contact">
                            {tr("Contact admissions", "एडमिशन टीम से संपर्क करें")}
                        </Link>
                    </Button>
                </div>
            </div>
        </section>
    );
}
