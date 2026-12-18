"use client";

import Link from "next/link";
import { Target, Award } from "lucide-react";
import { useLang } from "@/contexts/LanguageContext";
import { ABOUT_IMAGE } from "@/lib/constants";
import { INSTRUCTORS } from "@/lib/instructors";

export function AboutContent() {
    const { tr } = useLang();

    return (
        <div className="min-h-screen bg-white">
            {/* Hero */}
            <div className="bg-slate-900 text-white py-20">
                <div className="container text-center max-w-3xl">
                    <h1 className="text-4xl md:text-5xl font-bold mb-6">
                        {tr("Training India's Next Drone Pilots", "भारत के अगले ड्रोन पायलटों को तैयार करना")}
                    </h1>
                    <p className="text-xl text-slate-300">
                        {tr(
                            "We are dedicated to producing the safest, most skilled remote pilots in the industry.",
                            "हम इंडस्ट्री के सबसे सुरक्षित और कुशल रिमोट पायलट तैयार करने के लिए समर्पित हैं।"
                        )}
                    </p>
                </div>
            </div>

            <div className="container py-16">
                {/* Mission */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
                    <div className={ABOUT_IMAGE ? "" : "md:col-span-2 max-w-3xl mx-auto"}>
                        <h2 className="text-3xl font-bold text-slate-900 mb-6">{tr("Who we are", "हम कौन हैं")}</h2>
                        <p className="text-lg text-slate-600 mb-4 leading-relaxed">
                            {tr(
                                "JetVau Aerospace is a premier Remote Pilot Training Organization (RPTO) based in Jabalpur, Madhya Pradesh. Focused exclusively on drones, we provide rigorous training that meets the highest standards of the DGCA.",
                                "JetVau Aerospace जबलपुर, मध्य प्रदेश में स्थित एक प्रमुख रिमोट पायलट ट्रेनिंग ऑर्गनाइज़ेशन (RPTO) है। पूरी तरह ड्रोन पर केंद्रित, हम ऐसा कठोर प्रशिक्षण देते हैं जो DGCA के उच्चतम मानकों पर खरा उतरता है।"
                            )}
                        </p>
                        <p className="text-lg text-slate-600 leading-relaxed">
                            {tr(
                                "Our track record: most of the students we have trained are now earning well because of our training strategies.",
                                "हमारा ट्रैक रिकॉर्ड: हमारे ज़्यादातर छात्र हमारी ट्रेनिंग की रणनीतियों की वजह से आज अच्छी कमाई कर रहे हैं।"
                            )}
                        </p>
                    </div>
                    {/* Shown only once ABOUT_IMAGE is set in lib/constants.ts (company's own photo) */}
                    {ABOUT_IMAGE && (
                        <div
                            className="bg-slate-100 bg-cover bg-center rounded-2xl h-80"
                            style={{ backgroundImage: `url('${ABOUT_IMAGE}')` }}
                            role="img"
                            aria-label={tr("JetVau Aerospace training center", "JetVau Aerospace प्रशिक्षण केंद्र")}
                        />
                    )}
                </div>

                {/* How we teach */}
                <div className="mb-20 max-w-3xl mx-auto text-center">
                    <h2 className="text-3xl font-bold text-slate-900 mb-6">
                        {tr("Online and offline courses", "ऑनलाइन और ऑफलाइन कोर्स")}
                    </h2>
                    <p className="text-lg text-slate-600 leading-relaxed mb-4">
                        {tr(
                            "You can take our courses online or offline. Food, accommodation and transport are available on demand.",
                            "आप हमारे कोर्स ऑनलाइन या ऑफलाइन कर सकते हैं। मांग पर खाना, रहने की व्यवस्था और परिवहन उपलब्ध है।"
                        )}
                    </p>
                    <p className="text-lg text-slate-600 leading-relaxed">
                        {tr(
                            "We can also add drone training for schools.",
                            "हम स्कूलों के लिए ड्रोन ट्रेनिंग भी शुरू कर सकते हैं।"
                        )}
                    </p>
                </div>

                {/* Vision and mission */}
                <div className="bg-slate-50 rounded-3xl p-12">
                    <h2 className="text-3xl font-bold text-center text-slate-900 mb-12">
                        {tr("Our vision and mission", "हमारा विज़न और मिशन")}
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-center max-w-3xl mx-auto">
                        <div className="flex flex-col items-center">
                            <div className="w-16 h-16 bg-secondary/10 text-secondary rounded-full flex items-center justify-center mb-6">
                                <Target size={32} aria-hidden="true" />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-3">{tr("Vision", "विज़न")}</h3>
                            <p className="text-slate-600">{tr("To educate.", "शिक्षित करना।")}</p>
                        </div>

                        <div className="flex flex-col items-center">
                            <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-6">
                                <Award size={32} aria-hidden="true" />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-3">{tr("Mission", "मिशन")}</h3>
                            <p className="text-slate-600">{tr("To execute.", "अमल में लाना।")}</p>
                        </div>
                    </div>
                </div>

                {/* Instructors: kept low-key on purpose, listed here and on the Instructors page */}
                <div className="mt-16 border-t border-slate-100 pt-8 text-center">
                    <h2 className="text-lg font-semibold text-slate-700 mb-3">{tr("Instructors", "प्रशिक्षक")}</h2>
                    <ul className="flex flex-wrap justify-center gap-x-8 gap-y-1 text-slate-600">
                        {INSTRUCTORS.map((inst) => (
                            <li key={inst.name}>
                                {inst.name}, <span className="text-slate-500">{tr(inst.role, inst.roleHi)}</span>
                            </li>
                        ))}
                    </ul>
                    <Link href="/instructors" className="mt-3 inline-block text-sm text-slate-500 underline underline-offset-2 hover:text-secondary">
                        {tr("More about our instructors", "हमारे प्रशिक्षकों के बारे में और जानें")}
                    </Link>
                </div>
            </div>
        </div>
    );
}
