"use client";

import { useLang } from "@/contexts/LanguageContext";

export function Motto() {
    const { tr } = useLang();

    return (
        <section className="py-20 bg-primary text-white">
            <div className="container max-w-3xl text-center">
                <p className="text-3xl md:text-5xl font-bold tracking-tight">
                    {tr("Educate", "शिक्षित करें")} <span className="text-secondary">&bull;</span> {tr("Explore", "खोजें")} <span className="text-secondary">&bull;</span> {tr("Elevate", "आगे बढ़ें")}
                </p>
                <p className="mt-8 text-lg md:text-xl text-slate-200 leading-relaxed">
                    {tr(
                        "Drones are the next-generation technology of the world. Our professional training strategies have placed our trainees as professional pilots in various projects and government contract jobs.",
                        "ड्रोन दुनिया की अगली पीढ़ी की तकनीक है। हमारी पेशेवर ट्रेनिंग रणनीतियों से हमारे प्रशिक्षु विभिन्न प्रोजेक्ट्स और सरकारी कॉन्ट्रैक्ट की नौकरियों में पेशेवर पायलट के रूप में नियुक्त हुए हैं।"
                    )}
                </p>
            </div>
        </section>
    );
}
