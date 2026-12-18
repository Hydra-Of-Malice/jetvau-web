"use client";

import { MapPin, Wifi, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { COMPANY_INFO } from "@/lib/constants";
import { useLang } from "@/contexts/LanguageContext";

export function Location() {
    const { tr } = useLang();

    return (
        <section id="location" className="scroll-mt-24 py-20 bg-slate-50">
            <div className="container">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
                    <div className="space-y-6">
                        <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
                            {tr("Visit our training center", "हमारे प्रशिक्षण केंद्र आएं")}
                        </h2>
                        <div className="flex items-start gap-3 text-slate-700">
                            <MapPin className="text-secondary shrink-0 mt-1" size={22} aria-hidden="true" />
                            <p>{COMPANY_INFO.address || tr(COMPANY_INFO.location, COMPANY_INFO.locationHi)}</p>
                        </div>
                        <div className="flex items-start gap-3 text-slate-700">
                            <Wifi className="text-secondary shrink-0 mt-1" size={22} aria-hidden="true" />
                            <p>{tr("Courses available online and offline.", "कोर्स ऑनलाइन और ऑफलाइन उपलब्ध हैं।")}</p>
                        </div>
                        <Button variant="outline" className="gap-2" asChild>
                            <a href={COMPANY_INFO.mapsUrl} target="_blank" rel="noopener noreferrer">
                                {tr("Open in Google Maps", "गूगल मैप्स में खोलें")} <ExternalLink size={16} aria-hidden="true" />
                            </a>
                        </Button>
                    </div>

                    {/* The link sits over the map, so a click anywhere on it opens the Google Maps listing */}
                    <div className="relative h-80 rounded-2xl overflow-hidden bg-slate-200">
                        <iframe
                            src={COMPANY_INFO.mapsEmbedUrl}
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            title={tr("Map showing JetVau Aerospace in Jabalpur", "जबलपुर में JetVau Aerospace का नक्शा")}
                            loading="lazy"
                            referrerPolicy="strict-origin-when-cross-origin"
                        />
                        <a
                            href={COMPANY_INFO.mapsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={tr("Open the JetVau Aerospace listing in Google Maps", "गूगल मैप्स में JetVau Aerospace की लिस्टिंग खोलें")}
                            className="absolute inset-0 z-10 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-secondary focus-visible:ring-inset"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
