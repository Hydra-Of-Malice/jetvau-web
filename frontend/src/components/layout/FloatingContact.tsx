"use client";

import { Phone } from "lucide-react";
import { PHONE_HREF, WHATSAPP_HREF } from "@/lib/constants";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { useLang } from "@/contexts/LanguageContext";

export function FloatingContact() {
    const { tr } = useLang();

    return (
        <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-4">
            <a
                href={WHATSAPP_HREF}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-14 h-14 bg-green-600 text-white rounded-full shadow-lg hover:bg-green-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-600 focus-visible:ring-offset-2"
                aria-label={tr("Chat on WhatsApp", "व्हाट्सऐप पर चैट करें")}
            >
                <WhatsAppIcon size={28} />
            </a>

            <a
                href={PHONE_HREF}
                className="flex items-center justify-center w-14 h-14 bg-primary text-white rounded-full shadow-lg border border-white/30 hover:bg-slate-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                aria-label={tr("Call us", "हमें कॉल करें")}
            >
                <Phone size={24} aria-hidden="true" />
            </a>
        </div>
    );
}
