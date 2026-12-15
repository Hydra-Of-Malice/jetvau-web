"use client";

import { Briefcase } from "lucide-react";
import { useLang } from "@/contexts/LanguageContext";

// Names, role and experience come from the client's checklist. Add `bio` and `image` when they send them.
const INSTRUCTORS: {
    name: string;
    role: string;
    roleHi: string;
    exp: string;
    expHi: string;
    bio?: string;
    bioHi?: string;
}[] = [
    {
        name: "Mr. Phanindra",
        role: "Instructor",
        roleHi: "प्रशिक्षक",
        exp: "12 years in aviation",
        expHi: "विमानन में 12 वर्ष",
    },
    {
        name: "Mr. Vishal",
        role: "Instructor",
        roleHi: "प्रशिक्षक",
        exp: "12 years in aviation",
        expHi: "विमानन में 12 वर्ष",
    },
];

export function Instructors({ asPage = false }: { asPage?: boolean }) {
    const { lang, tr } = useLang();
    const Heading = asPage ? "h1" : "h2";

    return (
        <section className="py-20 bg-white">
            <div className="container">
                <div className="text-center mb-12">
                    <Heading className="text-3xl font-bold text-slate-900 mb-4">
                        {lang === "hi" ? (
                            <>अनुभवी <span className="text-secondary">प्रशिक्षकों</span> से सीखें</>
                        ) : (
                            <>Learn from <span className="text-secondary">experienced instructors</span></>
                        )}
                    </Heading>
                    <p className="text-slate-600 max-w-2xl mx-auto">
                        {tr(
                            "Our training is led by industry experts and leaders, including aeronautical engineers, retired defense personnel and scientists.",
                            "हमारी ट्रेनिंग इंडस्ट्री के विशेषज्ञों और लीडर्स के नेतृत्व में होती है, जिनमें एयरोनॉटिकल इंजीनियर, रक्षा सेवा से सेवानिवृत्त अधिकारी और वैज्ञानिक शामिल हैं।"
                        )}
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                    {INSTRUCTORS.map((inst) => (
                        <div key={inst.name} className="flex flex-col md:flex-row gap-6 items-center bg-slate-50 p-6 rounded-2xl border border-slate-100">
                            {/* Initials until real photos are added */}
                            <div
                                className="w-32 h-32 rounded-full bg-primary text-white shrink-0 border-4 border-white shadow-md flex items-center justify-center text-3xl font-semibold"
                                aria-hidden="true"
                            >
                                {inst.name.replace(/^(Capt|Mr|Dr|Ms|Mrs)\.?\s*/i, "").split(" ").map((part) => part[0]).join("").slice(0, 2)}
                            </div>

                            <div className="text-center md:text-left">
                                <h3 className="text-xl font-bold text-slate-900">{inst.name}</h3>
                                <div className="text-secondary font-medium mb-2">{tr(inst.role, inst.roleHi)}</div>
                                {inst.bio && (
                                    <p className="text-sm text-slate-600 mb-4 leading-relaxed">{tr(inst.bio, inst.bioHi || inst.bio)}</p>
                                )}

                                <div className="flex items-center justify-center md:justify-start gap-4 text-xs font-semibold text-slate-500">
                                    <div className="flex items-center gap-1">
                                        <Briefcase size={14} aria-hidden="true" /> {tr(inst.exp, inst.expHi)}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
