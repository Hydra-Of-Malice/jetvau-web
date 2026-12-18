"use client";

import Link from "next/link";
import { ArrowRight, Check, Wrench, Plane, Sprout, Clapperboard } from "lucide-react";
import { useLang } from "@/contexts/LanguageContext";

// Programme topics come from the owner's content. Links point at the course pages that exist.
const PROGRAMS: {
    icon: typeof Plane;
    title: string;
    titleHi: string;
    note?: string;
    noteHi?: string;
    href: string;
    topics: { en: string; hi: string }[];
}[] = [
    {
        icon: Plane,
        title: "Remote Pilot Certificate (RPC)",
        titleHi: "रिमोट पायलट सर्टिफिकेट (RPC)",
        note: "5 to 6 days",
        noteHi: "5 से 6 दिन",
        href: "/courses/remote-pilot-certificate-rpc",
        topics: [
            { en: "Theory", hi: "थ्योरी" },
            { en: "Simulator flying", hi: "सिम्युलेटर फ्लाइंग" },
            { en: "Practical flying", hi: "प्रैक्टिकल फ्लाइंग" },
        ],
    },
    {
        icon: Wrench,
        title: "Drone Assembly",
        titleHi: "ड्रोन असेंबली",
        href: "/courses/drone-assembly",
        topics: [
            { en: "Understanding drone anatomy", hi: "ड्रोन की बनावट को समझना" },
            { en: "Drone electronics and propulsion system", hi: "ड्रोन इलेक्ट्रॉनिक्स और प्रोपल्शन सिस्टम" },
            { en: "Mechanical components and integration", hi: "यांत्रिक पुर्जे और इंटीग्रेशन" },
        ],
    },
    {
        icon: Sprout,
        title: "Agriculture Focused Training",
        titleHi: "कृषि-केंद्रित प्रशिक्षण",
        href: "/courses/agriculture-drone-training",
        topics: [
            { en: "Agriculture drone anatomy", hi: "कृषि ड्रोन की बनावट" },
            { en: "Indian crops and varieties", hi: "भारतीय फसलें और उनकी किस्में" },
            { en: "Crop-specific spraying techniques", hi: "फसल के अनुसार छिड़काव की तकनीकें" },
            { en: "Crop monitoring", hi: "फसल की निगरानी" },
        ],
    },
    {
        icon: Clapperboard,
        title: "Specialization Courses",
        titleHi: "स्पेशलाइज़ेशन कोर्स",
        href: "/courses",
        topics: [
            { en: "Drone cinematography", hi: "ड्रोन सिनेमैटोग्राफी" },
            { en: "Survey and mapping", hi: "सर्वे और मैपिंग" },
            { en: "FPV drone training", hi: "FPV ड्रोन ट्रेनिंग" },
        ],
    },
];

export function Programs() {
    const { lang, tr } = useLang();

    return (
        <section className="py-20 bg-white">
            <div className="container">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900 max-w-2xl">
                        {lang === "hi" ? (
                            <>इंडस्ट्री के लिए तैयार <span className="text-secondary">ड्रोन पायलट ट्रेनिंग</span></>
                        ) : (
                            <>Industry-ready <span className="text-secondary">drone pilot training</span></>
                        )}
                    </h2>
                    <Link href="/courses" className="flex items-center gap-2 font-semibold text-primary hover:text-secondary transition-colors">
                        {tr("View all courses", "सभी कोर्स देखें")} <ArrowRight size={20} aria-hidden="true" />
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {PROGRAMS.map((program) => (
                        <div key={program.title} className="flex flex-col bg-white rounded-2xl border border-slate-100 shadow-sm p-6 hover:shadow-md transition-shadow">
                            <div className="w-12 h-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-4">
                                <program.icon size={24} aria-hidden="true" />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-1">{tr(program.title, program.titleHi)}</h3>
                            {program.note && (
                                <p className="text-sm text-slate-500">{tr(program.note, program.noteHi || program.note)}</p>
                            )}
                            <ul className="space-y-2 mt-3 flex-grow">
                                {program.topics.map((topic) => (
                                    <li key={topic.en} className="flex items-start gap-2 text-sm text-slate-600">
                                        <Check size={16} className="text-secondary shrink-0 mt-0.5" aria-hidden="true" />
                                        <span>{tr(topic.en, topic.hi)}</span>
                                    </li>
                                ))}
                            </ul>
                            <Link href={program.href} className="mt-6 inline-flex items-center gap-2 font-semibold text-primary hover:text-secondary transition-colors">
                                {tr("View details", "विवरण देखें")} <ArrowRight size={16} aria-hidden="true" />
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
