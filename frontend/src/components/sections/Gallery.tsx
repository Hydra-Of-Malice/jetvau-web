"use client";

import { GALLERY_IMAGES } from "@/lib/constants";
import { useLang } from "@/contexts/LanguageContext";

// Hidden until the company adds its own photos to GALLERY_IMAGES in lib/constants.ts.
export function Gallery() {
    const { tr } = useLang();
    if (GALLERY_IMAGES.length === 0) return null;

    return (
        <section id="gallery" className="scroll-mt-24 py-20 bg-white">
            <div className="container">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">{tr("Gallery", "गैलरी")}</h2>
                    <p className="text-slate-600 max-w-2xl mx-auto">
                        {tr("A look at training, flying and life at our center in Jabalpur.", "जबलपुर में हमारे केंद्र की ट्रेनिंग, फ्लाइंग और माहौल की एक झलक।")}
                    </p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {GALLERY_IMAGES.map((image) => (
                        <div key={image.src} className="aspect-[4/3] overflow-hidden rounded-xl bg-slate-100">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                                src={image.src}
                                alt={tr(image.alt, image.altHi)}
                                loading="lazy"
                                className="h-full w-full object-cover hover:scale-105 transition-transform duration-300"
                            />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
