"use client";

import { useLang } from "@/contexts/LanguageContext";

// Scrolling strip under the hero. Add or remove lines here.
const ITEMS: { en: string; hi: string }[] = [
    { en: "EMI options available (Terms and Conditions apply)", hi: "EMI विकल्प उपलब्ध (नियम और शर्तें लागू)" },
    { en: "Expert Trainers from the Armed Forces", hi: "सशस्त्र बलों से आए विशेषज्ञ प्रशिक्षक" },
    { en: "RPC valid for 10 years", hi: "RPC 10 साल तक वैध" },
    { en: "Instructor viva guidance", hi: "प्रशिक्षक द्वारा वाइवा गाइडेंस" },
    { en: "Specialized career guidance sessions", hi: "विशेष करियर गाइडेंस सेशन" },
    { en: "Food, accommodation and transport available", hi: "खाना, रहने की व्यवस्था और परिवहन उपलब्ध" },
];

export function InstructorTicker() {
    const { tr } = useLang();
    // Each half of the track must be wider than the screen, or the loop shows a gap. So repeat
    // the list to at least 8 entries per half, and render two halves (the animation moves 50%).
    const half = Array.from({ length: Math.ceil(8 / ITEMS.length) }, () => ITEMS).flat();
    const loop = [...half, ...half];

    return (
        <section
            className="jv-marquee overflow-hidden bg-primary py-3 text-white"
            aria-label={tr("Highlights", "मुख्य विशेषताएं")}
        >
            <div className="jv-marquee-track flex w-max gap-12 whitespace-nowrap text-sm font-medium">
                {loop.map((item, i) => (
                    <span key={i} className="flex items-center gap-12" aria-hidden={i >= half.length}>
                        {tr(item.en, item.hi)}
                        <span className="text-secondary" aria-hidden="true">•</span>
                    </span>
                ))}
            </div>
        </section>
    );
}
