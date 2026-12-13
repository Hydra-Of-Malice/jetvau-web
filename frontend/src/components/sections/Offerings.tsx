"use client";

import Link from "next/link";
import { Wifi, GraduationCap, Home } from "lucide-react";
import { useLang } from "@/contexts/LanguageContext";

const CARDS = [
    {
        icon: Wifi,
        title: "Online and offline courses",
        titleHi: "ऑनलाइन और ऑफलाइन कोर्स",
        desc: "Choose the way you want to learn.",
        descHi: "अपनी सुविधा के अनुसार सीखने का तरीका चुनें।",
    },
    {
        icon: Home,
        title: "Food, stay and transport",
        titleHi: "खाना, रहना और परिवहन",
        desc: "Food, accommodation and transport are available on demand.",
        descHi: "मांग पर खाना, रहने की व्यवस्था और परिवहन उपलब्ध है।",
    },
    {
        icon: GraduationCap,
        title: "School training",
        titleHi: "स्कूल ट्रेनिंग",
        desc: "Drone training programs for schools can also be arranged.",
        descHi: "स्कूलों के लिए ड्रोन ट्रेनिंग प्रोग्राम भी कराए जा सकते हैं।",
    },
];

export function Offerings() {
    const { tr } = useLang();

    return (
        <section className="py-16 bg-slate-50">
            <div className="container">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {CARDS.map((card) => (
                        <div key={card.title} className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                            <div className="w-12 h-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-4">
                                <card.icon size={24} aria-hidden="true" />
                            </div>
                            <h3 className="font-bold text-slate-900 mb-2">{tr(card.title, card.titleHi)}</h3>
                            <p className="text-sm text-slate-600">{tr(card.desc, card.descHi)}</p>
                        </div>
                    ))}
                </div>
                <p className="text-center mt-8 text-slate-600">
                    <Link href="/contact" className="font-semibold text-primary hover:text-secondary transition-colors">
                        {tr("Contact us for details", "विवरण के लिए हमसे संपर्क करें")}
                    </Link>
                </p>
            </div>
        </section>
    );
}
