"use client";

import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { COMPANY_INFO, PHONE_HREF } from "@/lib/constants";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { useLang } from "@/contexts/LanguageContext";

export function ContactContent() {
    const { lang, tr } = useLang();

    return (
        <div className="min-h-screen bg-slate-50 py-12">
            <div className="container">
                <h1 className="text-4xl font-bold text-center text-slate-900 mb-12">{tr("Get in touch", "हमसे संपर्क करें")}</h1>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

                    {/* Contact Info */}
                    <div className="space-y-8">
                        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 space-y-6">
                            <h2 className="text-2xl font-bold text-slate-900">{tr("Training center", "प्रशिक्षण केंद्र")}</h2>

                            <div className="flex items-start gap-4">
                                <div className="p-3 bg-secondary/10 text-secondary rounded-lg">
                                    <MapPin size={24} aria-hidden="true" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-slate-900">{tr("Address", "पता")}</h3>
                                    <p className="text-slate-600 leading-relaxed">
                                        {COMPANY_INFO.address && <>{COMPANY_INFO.address} <br /></>}
                                        {tr(COMPANY_INFO.location, COMPANY_INFO.locationHi)}
                                    </p>
                                    <a
                                        href={COMPANY_INFO.mapsUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-sm font-medium text-secondary hover:underline"
                                    >
                                        {tr("View on Google Maps", "गूगल मैप्स पर देखें")}
                                    </a>
                                </div>
                            </div>

                            <div className="flex items-center gap-4">
                                <div className="p-3 bg-secondary/10 text-secondary rounded-lg">
                                    <Phone size={24} aria-hidden="true" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-slate-900">{tr("Phone", "फोन")}</h3>
                                    <a href={PHONE_HREF} className="text-slate-600 hover:text-primary">
                                        {COMPANY_INFO.phone}
                                    </a>
                                </div>
                            </div>

                            <div className="flex items-center gap-4">
                                <div className="p-3 bg-secondary/10 text-secondary rounded-lg">
                                    <Mail size={24} aria-hidden="true" />
                                </div>
                                <div className="min-w-0">
                                    <h3 className="font-semibold text-slate-900">{tr("Email", "ईमेल")}</h3>
                                    <div className="flex flex-col">
                                        <a href={`mailto:${COMPANY_INFO.email}`} className="text-slate-600 hover:text-primary break-all">
                                            {COMPANY_INFO.email}
                                        </a>
                                        <a href={`mailto:${COMPANY_INFO.secondaryEmail}`} className="text-slate-600 hover:text-primary break-all">
                                            {COMPANY_INFO.secondaryEmail}
                                        </a>
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center gap-4">
                                <div className="p-3 bg-secondary/10 text-secondary rounded-lg">
                                    <Clock size={24} aria-hidden="true" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-slate-900">{tr("Hours", "समय")}</h3>
                                    <p className="text-slate-600">
                                        {lang === "hi" ? COMPANY_INFO.hoursHi : COMPANY_INFO.hours}
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Map */}
                        <div className="relative bg-slate-200 h-64 rounded-2xl overflow-hidden">
                            <iframe
                                src={COMPANY_INFO.mapsEmbedUrl}
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                title={tr("Map showing JetVau Aerospace in Jabalpur", "जबलपुर में JetVau Aerospace का नक्शा")}
                                loading="lazy"
                                referrerPolicy="strict-origin-when-cross-origin"
                            ></iframe>
                            <a
                                href={COMPANY_INFO.mapsUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={tr("Open the JetVau Aerospace listing in Google Maps", "गूगल मैप्स में JetVau Aerospace की लिस्टिंग खोलें")}
                                className="absolute inset-0 z-10 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-secondary focus-visible:ring-inset"
                            />
                        </div>
                    </div>

                    {/* Form */}
                    <div>
                        <EnquiryForm className="bg-white shadow-lg border border-slate-200" />
                    </div>

                </div>
            </div>
        </div>
    );
}
