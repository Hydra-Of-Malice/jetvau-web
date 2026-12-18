"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, BadgeIndianRupee, Check, ChevronDown, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { EMI_NOTE, EMI_NOTE_HI, HERO_IMAGE, OFFER_LABEL, OFFER_LABEL_HI, TERMS_NOTE, TERMS_NOTE_HI, WHATSAPP_HREF } from "@/lib/constants";
import { useLang } from "@/contexts/LanguageContext";

const CHIPS = [
    { en: "DGCA aligned curriculum", hi: "DGCA के अनुरूप पाठ्यक्रम" },
    { en: "Expert instructors", hi: "अनुभवी प्रशिक्षक" },
    { en: "Standard operating procedures", hi: "मानक संचालन प्रक्रियाएं" },
];

export function Hero() {
    const { lang, tr } = useLang();

    return (
        <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-slate-900 py-20">
            {/* Background photo with overlay. Set HERO_IMAGE in lib/constants.ts once the company has its own photo. */}
            <div
                className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
                style={HERO_IMAGE ? { backgroundImage: `url('${HERO_IMAGE}')` } : undefined}
            >
                <div className={HERO_IMAGE ? "absolute inset-0 bg-slate-900/70" : "absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-900 to-primary/60"} />
            </div>

            <div className="container relative z-10 text-white">
                <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                    className="max-w-3xl space-y-6"
                >
                    <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                        {lang === "hi" ? (
                            <>जबलपुर में भारत सरकार (DGCA) द्वारा <span className="text-secondary">अधिकृत प्रशिक्षण</span></>
                        ) : (
                            <>Govt of India (DGCA) <span className="text-secondary">Authorized Training</span> in Jabalpur</>
                        )}
                    </h1>

                    <p className="text-lg md:text-xl text-slate-200 max-w-2xl leading-relaxed">
                        {lang === "hi" ? (
                            <>
                                <span className="font-semibold text-white">10 साल तक वैध रिमोट पायलट सर्टिफिकेट (RPC)</span> पाएं
                                और अपने करियर को नई उड़ान दें।
                            </>
                        ) : (
                            <>
                                Get your <span className="font-semibold text-white">Remote Pilot Certificate (RPC), valid for 10 years</span>,
                                and launch a high-flying career.
                            </>
                        )}
                    </p>

                    <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm md:text-base text-slate-100">
                        {CHIPS.map((chip) => (
                            <li key={chip.en} className="flex items-center gap-2">
                                <Check size={18} className="text-secondary shrink-0" aria-hidden="true" />
                                {tr(chip.en, chip.hi)}
                            </li>
                        ))}
                    </ul>

                    <div className="flex flex-col sm:flex-row gap-4 pt-2">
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

                    <div className="flex flex-wrap items-center gap-3">
                        <a
                            href={WHATSAPP_HREF}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-block rounded-full border border-secondary/60 bg-secondary/15 px-4 py-1.5 text-sm font-medium text-orange-200 hover:bg-secondary/25 transition-colors"
                        >
                            {tr(OFFER_LABEL, OFFER_LABEL_HI)}
                        </a>
                        <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-1.5 text-sm font-semibold text-white shadow-sm">
                            <BadgeIndianRupee size={16} aria-hidden="true" />
                            {tr(EMI_NOTE, EMI_NOTE_HI)}
                        </span>
                    </div>
                    <p className="text-xs text-slate-400">
                        <Link href="/terms" className="underline underline-offset-2 hover:text-white">
                            {tr(TERMS_NOTE, TERMS_NOTE_HI)}
                        </Link>
                    </p>
                </motion.div>
            </div>

            <div className="absolute bottom-4 left-1/2 z-10 -translate-x-1/2 flex flex-col items-center text-xs text-slate-300" aria-hidden="true">
                {tr("Scroll", "नीचे स्क्रॉल करें")}
                <ChevronDown size={18} className="animate-bounce motion-reduce:animate-none" />
            </div>
        </section>
    );
}
