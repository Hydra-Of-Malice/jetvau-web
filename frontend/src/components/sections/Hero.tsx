"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { WHATSAPP_HREF } from "@/lib/constants";
import { useLang } from "@/contexts/LanguageContext";

export function Hero() {
    const { lang, tr } = useLang();

    return (
        <section className="relative h-[90vh] min-h-[600px] flex items-center overflow-hidden bg-slate-900">
            {/* Background Image with Overlay */}
            <div
                className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: "url('/images/hero-drone.jpg')" }} // Add public/images/hero-drone.jpg
            >
                <div className="absolute inset-0 bg-slate-900/70" /> {/* Dark Overlay */}
            </div>

            <div className="container relative z-10 text-white">
                <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                    className="max-w-3xl space-y-6"
                >
                    <p className="text-secondary font-medium text-sm">
                        {tr("A Govt (DGCA) authorized training center", "सरकारी (DGCA) अधिकृत प्रशिक्षण केंद्र")}
                    </p>

                    <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                        {lang === "hi" ? (
                            <>जबलपुर में <span className="text-secondary">ड्रोन ऑपरेशन</span> में महारत हासिल करें</>
                        ) : (
                            <>Master <span className="text-secondary">drone operations</span> in Jabalpur</>
                        )}
                    </h1>

                    <p className="text-lg md:text-xl text-slate-200 max-w-2xl leading-relaxed">
                        {lang === "hi" ? (
                            <>
                                <span className="font-semibold text-white">रिमोट पायलट सर्टिफिकेट (RPC)</span> पाएं और अपने करियर को नई उड़ान दें।
                                प्रैक्टिकल अनुभव के लिए भारत के सर्वश्रेष्ठ ड्रोन ट्रेनिंग संस्थान से जुड़ें।
                            </>
                        ) : (
                            <>
                                Get your <span className="font-semibold text-white">Remote Pilot Certificate (RPC)</span> and launch a high-flying career.
                                Join India&apos;s best drone training institute for hands-on practical experience.
                            </>
                        )}
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 pt-4">
                        <Button variant="secondary" size="lg" className="gap-2" asChild>
                            <Link href="/courses">
                                {tr("Start training", "ट्रेनिंग शुरू करें")} <ArrowRight size={18} aria-hidden="true" />
                            </Link>
                        </Button>

                        <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-slate-900 gap-2" asChild>
                            <a href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer">
                                <MessageCircle size={18} aria-hidden="true" />
                                {tr("Chat on WhatsApp", "व्हाट्सऐप पर चैट करें")}
                            </a>
                        </Button>
                    </div>

                    <p className="text-sm text-slate-400 pt-2">
                        {tr("Limited seats in each batch", "हर बैच में सीमित सीटें")}
                    </p>
                </motion.div>
            </div>
        </section>
    );
}
