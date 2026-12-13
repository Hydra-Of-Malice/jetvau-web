"use client";

import { Target, Users, Plane, Shield } from "lucide-react";
import { useLang } from "@/contexts/LanguageContext";

const REASONS = [
    {
        icon: Shield,
        title: "Trainers of armed forces",
        titleHi: "सशस्त्र बलों को प्रशिक्षित करने वाले प्रशिक्षक",
        desc: "Experienced trainers who have trained armed forces personnel.",
        descHi: "अनुभवी प्रशिक्षक, जिन्होंने सशस्त्र बलों के जवानों को प्रशिक्षित किया है।",
    },
    {
        icon: Users,
        title: "Industry experts",
        titleHi: "इंडस्ट्री विशेषज्ञ",
        desc: "Learn from engineers, scientists and professionals working in the drone industry.",
        descHi: "ड्रोन इंडस्ट्री में काम करने वाले इंजीनियर, वैज्ञानिक और पेशेवरों से सीखें।",
    },
    {
        icon: Target,
        title: "Career guidance sessions",
        titleHi: "करियर गाइडेंस सेशन",
        desc: "Specialized career guidance sessions, with placement assistance for drone pilot jobs.",
        descHi: "विशेष करियर गाइडेंस सेशन, साथ में ड्रोन पायलट की नौकरियों के लिए प्लेसमेंट सहायता।",
    },
    {
        icon: Plane,
        title: "Hands-on training",
        titleHi: "प्रैक्टिकल ट्रेनिंग",
        desc: "20 hours of flying on actual DGCA-approved drones.",
        descHi: "असली DGCA-अनुमोदित ड्रोन पर 20 घंटे की फ्लाइंग।",
    },
];

export function WhyUs() {
    const { lang, tr } = useLang();

    return (
        <section className="py-20 bg-slate-50">
            <div className="container">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                    {/* Content */}
                    <div className="space-y-8">
                        <div className="space-y-4">
                            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
                                {lang === "hi" ? (
                                    <><span className="text-secondary">JetVau</span> क्यों चुनें</>
                                ) : (
                                    <>Why choose <span className="text-secondary">JetVau</span></>
                                )}
                            </h2>
                            <p className="text-lg text-slate-600">
                                {tr(
                                    "We train you to fly and to operate commercially. Our curriculum goes beyond the basics to include real-world scenarios.",
                                    "हम आपको ड्रोन उड़ाना और व्यावसायिक रूप से संचालित करना, दोनों सिखाते हैं। हमारा पाठ्यक्रम बुनियादी बातों से आगे बढ़कर वास्तविक परिस्थितियों को भी शामिल करता है।"
                                )}
                            </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            {REASONS.map((item) => (
                                <div key={item.title} className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                                    <div className="w-12 h-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-4">
                                        <item.icon size={24} aria-hidden="true" />
                                    </div>
                                    <h3 className="font-bold text-slate-900 mb-2">{tr(item.title, item.titleHi)}</h3>
                                    <p className="text-sm text-slate-600">{tr(item.desc, item.descHi)}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Image Side */}
                    {/* Photo slot: add public/images/why-us.jpg (student operating a drone in the field) */}
                    <div
                        className="relative h-80 lg:h-[600px] bg-slate-200 bg-cover bg-center rounded-3xl overflow-hidden shadow-sm lg:order-last order-first"
                        style={{ backgroundImage: "url('/images/why-us.jpg')" }}
                        role="img"
                        aria-label={tr("Student operating a drone in the field", "मैदान में ड्रोन उड़ाता छात्र")}
                    />

                </div>
            </div>
        </section>
    );
}
