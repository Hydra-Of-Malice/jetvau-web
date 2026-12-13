"use client";

import { useLang } from "@/contexts/LanguageContext";

// Scrolling strip with instructor details. Update names here when the client sends more.
const ITEMS: { en: string; hi: string }[] = [
    { en: "Mr. Phanindra, Instructor, 12 years in aviation", hi: "श्री फणींद्र, प्रशिक्षक, विमानन में 12 वर्ष" },
    { en: "Mr. Vishal, Instructor, 12 years in aviation", hi: "श्री विशाल, प्रशिक्षक, विमानन में 12 वर्ष" },
    { en: "Trainers of armed forces personnel", hi: "सशस्त्र बलों को प्रशिक्षित करने वाले प्रशिक्षक" },
    { en: "RPC valid for 10 years", hi: "RPC 10 साल तक वैध" },
];

export function InstructorTicker() {
    const { tr } = useLang();
    // The list is rendered twice so the loop has no gap.
    const loop = [...ITEMS, ...ITEMS];

    return (
        <section
            className="jv-marquee overflow-hidden bg-primary py-3 text-white"
            aria-label={tr("Our instructors", "हमारे प्रशिक्षक")}
        >
            <div className="jv-marquee-track flex w-max gap-12 whitespace-nowrap text-sm font-medium">
                {loop.map((item, i) => (
                    <span key={i} className="flex items-center gap-12" aria-hidden={i >= ITEMS.length}>
                        {tr(item.en, item.hi)}
                        <span className="text-secondary" aria-hidden="true">•</span>
                    </span>
                ))}
            </div>
        </section>
    );
}
