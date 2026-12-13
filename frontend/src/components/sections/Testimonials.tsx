"use client";

import Link from "next/link";
import { Quote, Star } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useLang } from "@/contexts/LanguageContext";

// Real student reviews go here once the client sends them, with each student's written permission.
// While the list is empty only the heading and the 200+ line show.
const TESTIMONIALS: {
    name: string;
    role: string;
    content: string;
    rating: number;
}[] = [];

export function Testimonials() {
    const { tr } = useLang();

    return (
        <section className="py-20 bg-slate-900 text-white">
            <div className="container">
                <div className={`text-center ${TESTIMONIALS.length > 0 ? "mb-16" : ""}`}>
                    <h2 className="text-3xl font-bold mb-4">{tr("Success stories", "सफलता की कहानियां")}</h2>
                    <p className="text-slate-400">
                        {tr("Join 200+ satisfied pilots trained by us.", "हमारे द्वारा प्रशिक्षित 200+ संतुष्ट पायलटों से जुड़ें।")}
                    </p>
                    {TESTIMONIALS.length === 0 && (
                        <div className="mt-8">
                            <Button variant="secondary" size="lg" asChild>
                                <Link href="/contact">{tr("Talk to admissions", "एडमिशन टीम से बात करें")}</Link>
                            </Button>
                        </div>
                    )}
                </div>

                {TESTIMONIALS.length > 0 && (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {TESTIMONIALS.map((testi) => (
                            <figure key={testi.name} className="bg-slate-800 p-8 rounded-2xl border border-slate-700">
                                <Quote className="text-secondary mb-4 opacity-50" size={32} aria-hidden="true" />
                                <blockquote className="text-slate-300 mb-6">&ldquo;{testi.content}&rdquo;</blockquote>

                                <figcaption className="flex items-center justify-between">
                                    <div>
                                        <p className="font-bold">{testi.name}</p>
                                        <span className="text-xs text-slate-400">{testi.role}</span>
                                    </div>
                                    <div className="flex gap-1 text-yellow-400" role="img" aria-label={`${testi.rating} out of 5 stars`}>
                                        {[...Array(testi.rating)].map((_, i) => (
                                            <Star key={i} size={14} fill="currentColor" aria-hidden="true" />
                                        ))}
                                    </div>
                                </figcaption>
                            </figure>
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
}
