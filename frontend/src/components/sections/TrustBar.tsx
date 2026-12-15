"use client";

import { ShieldCheck, Award, Users, Briefcase } from "lucide-react";
import { useLang } from "@/contexts/LanguageContext";

const TRUST_ITEMS = [
    {
        icon: ShieldCheck,
        title: "DGCA aligned curriculum",
        titleHi: "DGCA के अनुरूप पाठ्यक्रम",
        desc: "Industry-oriented training",
        descHi: "इंडस्ट्री-उन्मुख प्रशिक्षण",
    },
    {
        icon: Award,
        title: "Expert instructors",
        titleHi: "अनुभवी प्रशिक्षक",
        desc: "Engineers, defense veterans, scientists",
        descHi: "इंजीनियर, रक्षा सेवानिवृत्त, वैज्ञानिक",
    },
    {
        icon: Users,
        title: "100% safety record",
        titleHi: "100% सुरक्षा रिकॉर्ड",
        desc: "Standard operating procedures",
        descHi: "मानक संचालन प्रक्रियाएं",
    },
    {
        icon: Briefcase,
        title: "100% placement assistance",
        titleHi: "100% प्लेसमेंट सहायता",
        desc: "Industry connections",
        descHi: "इंडस्ट्री से जुड़ाव",
    }
];

export function TrustBar() {
    const { tr } = useLang();

    return (
        <section className="bg-slate-50 border-b border-slate-100 py-12">
            <div className="container">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    {TRUST_ITEMS.map((item) => (
                        <div key={item.title} className="flex flex-col items-center text-center space-y-3">
                            <div className="p-3 bg-white rounded-full shadow-sm text-[var(--color-primary)]">
                                <item.icon size={32} aria-hidden="true" />
                            </div>
                            <div>
                                <h3 className="font-bold text-slate-900">{tr(item.title, item.titleHi)}</h3>
                                <p className="text-sm text-slate-500">{tr(item.desc, item.descHi)}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
