"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { OFFER_LABEL, OFFER_LABEL_HI, WHATSAPP_HREF } from "@/lib/constants";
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
                            <>जबलपुर में <span className="text-secondary">ड्रोन ट्रेनिंग</span></>
                        ) : (
                            <><span className="text-secondary">Drone training</span> in Jabalpur</>
                        )}
                    </h1>

                    <p className="text-lg md:text-xl text-slate-200 max-w-2xl leading-relaxed">
                        {lang === "hi" ? (
                            <>
                                <span className="font-semibold text-white">10 साल तक वैध रिमोट पायलट सर्टिफिकेट (RPC)</span> पाएं
                                और अपने करियर को नई उड़ान दें। DGCA के अनुरूप पाठ्यक्रम और प्रैक्टिकल फ्लाइंग।
                            </>
                        ) : (
                            <>
                                Get your <span className="font-semibold text-white">Remote Pilot Certificate (RPC), valid for 10 years</span>,
                                and launch a high-flying career. DGCA aligned curriculum with hands-on flying.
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

                    <a
                        href={WHATSAPP_HREF}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block rounded-full border border-secondary/60 bg-secondary/15 px-4 py-1.5 text-sm font-medium text-orange-200 hover:bg-secondary/25 transition-colors"
                    >
                        {tr(OFFER_LABEL, OFFER_LABEL_HI)}
                    </a>
                </motion.div>
            </div>
        </section>
    );
}
