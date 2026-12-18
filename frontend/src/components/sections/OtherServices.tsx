"use client";

import { Ruler, Route, TrainFront, Zap, Map as MapIcon, GraduationCap, FlaskConical, Target } from "lucide-react";
import { useLang } from "@/contexts/LanguageContext";

const SERVICES = [
    { icon: Ruler, en: "Survey", hi: "सर्वे" },
    { icon: Route, en: "Roadways", hi: "सड़क मार्ग" },
    { icon: TrainFront, en: "Railways", hi: "रेलवे" },
    { icon: Zap, en: "Transmission lines", hi: "ट्रांसमिशन लाइनें" },
    { icon: MapIcon, en: "Urban planning", hi: "शहरी नियोजन" },
    { icon: GraduationCap, en: "School training", hi: "स्कूल ट्रेनिंग" },
    { icon: FlaskConical, en: "Lab setups", hi: "लैब सेटअप" },
    { icon: Target, en: "Training arena setup", hi: "ट्रेनिंग एरीना सेटअप" },
];

export function OtherServices() {
    const { tr } = useLang();

    return (
        <section className="py-20 bg-slate-50">
            <div className="container">
                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 text-center mb-12">
                    {tr("Other services", "अन्य सेवाएं")}
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                    {SERVICES.map((service) => (
                        <div key={service.en} className="flex flex-col items-center text-center gap-3 bg-white rounded-xl border border-slate-100 shadow-sm p-6">
                            <div className="w-12 h-12 rounded-lg bg-secondary/10 text-secondary flex items-center justify-center">
                                <service.icon size={24} aria-hidden="true" />
                            </div>
                            <h3 className="font-semibold text-slate-900">{tr(service.en, service.hi)}</h3>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
