"use client";

import { MapPin, Compass, Utensils, Award, ShieldCheck } from "lucide-react";
import { useLang } from "@/contexts/LanguageContext";

const HIGHLIGHTS = [
    {
        icon: MapPin,
        title: "Explore tourist places around the RPTO",
        titleHi: "RPTO के आसपास के पर्यटन स्थल घूमें",
    },
    {
        icon: Compass,
        title: "Specialized career guidance sessions",
        titleHi: "विशेष करियर गाइडेंस सेशन",
    },
    {
        icon: Utensils,
        title: "Food, accommodation and transport available",
        titleHi: "खाना, रहने की व्यवस्था और परिवहन उपलब्ध",
    },
    {
        icon: Award,
        title: "Our trainers are aviation experts and aeronautical engineers",
        titleHi: "हमारे प्रशिक्षक विमानन विशेषज्ञ और एयरोनॉटिकल इंजीनियर हैं",
    },
    {
        icon: ShieldCheck,
        title: "Expert Trainers from the Armed Forces",
        titleHi: "सशस्त्र बलों से आए विशेषज्ञ प्रशिक्षक",
    },
];

export function TrustBar() {
    const { tr } = useLang();

    return (
        <section className="bg-slate-50 border-b border-slate-100 py-12">
            <div className="container">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
                    {HIGHLIGHTS.map((item) => (
                        <div key={item.title} className="flex flex-col items-center text-center space-y-3 sm:last:col-span-2 lg:last:col-span-1">
                            <div className="p-3 bg-white rounded-full shadow-sm text-[var(--color-primary)]">
                                <item.icon size={32} aria-hidden="true" />
                            </div>
                            <h3 className="font-semibold text-slate-900 text-sm leading-snug max-w-[14rem]">{tr(item.title, item.titleHi)}</h3>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
