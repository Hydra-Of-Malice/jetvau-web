"use client";

import Link from "next/link";
import { Clock, Tag, CheckCircle, ArrowRight, Plane } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { resolveApiUrl } from "@/lib/api";
import { useLang } from "@/contexts/LanguageContext";
import { PRICE_LABEL, PRICE_LABEL_HI, EMI_NOTE, EMI_NOTE_HI } from "@/lib/constants";

interface CourseCardProps {
    slug: string;
    title: string;
    category: string;
    duration: string;
    image: string;
    features: string[];
    isEnrolled?: boolean;
}

const CATEGORY_HI: Record<string, string> = {
    Certification: "सर्टिफिकेशन",
    Specialization: "स्पेशलाइज़ेशन",
};

// Prices are not shown on the site. Visitors are asked to contact admissions for the latest fees.
export function CourseCard({ slug, title, category, duration, image, features, isEnrolled }: CourseCardProps) {
    const { tr } = useLang();

    return (
        <div className="group bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-md transition-shadow flex flex-col h-full">
            {/* Image Container */}
            <div className="relative h-48 bg-slate-200 overflow-hidden">
                {image ? (
                    // Course images are served by the API, which next/image isn't configured for
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={resolveApiUrl(image)} alt={title} loading="lazy" className="w-full h-full object-cover" />
                ) : (
                    <div className="absolute inset-0 bg-slate-800 flex items-center justify-center text-slate-500" aria-hidden="true">
                        <Plane size={40} />
                    </div>
                )}
                <div className="absolute top-4 left-4 flex flex-col gap-2">
                    <span className="px-3 py-1 w-fit text-xs font-semibold bg-white/90 text-primary rounded-full shadow-sm">
                        {tr(category, CATEGORY_HI[category] || category)}
                    </span>
                    {isEnrolled && (
                        <span className="px-3 py-1 w-fit text-xs font-semibold bg-green-600 text-white rounded-full shadow-sm flex items-center gap-1.5">
                            <CheckCircle size={14} aria-hidden="true" />
                            {tr("Enrolled", "नामांकित")}
                        </span>
                    )}
                </div>
            </div>

            <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-secondary transition-colors">
                    {title}
                </h3>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-500 mb-4">
                    {duration && (
                        <div className="flex items-center gap-1">
                            <Clock size={16} aria-hidden="true" />
                            <span>{duration}</span>
                        </div>
                    )}
                    <div className="flex items-center gap-1.5 font-semibold">
                        <Tag size={16} className="text-primary" aria-hidden="true" />
                        <span className="text-primary">{tr(PRICE_LABEL, PRICE_LABEL_HI)}</span>
                    </div>
                </div>
                <p className="text-xs text-slate-500 -mt-2 mb-4">{tr(EMI_NOTE, EMI_NOTE_HI)}</p>

                {features.length > 0 && (
                    <ul className="space-y-2 mb-6 flex-grow">
                        {features.slice(0, 3).map((feat, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-sm text-slate-600">
                                <CheckCircle size={16} className="text-secondary shrink-0 mt-0.5" aria-hidden="true" />
                                <span>{feat}</span>
                            </li>
                        ))}
                    </ul>
                )}
                {features.length === 0 && <div className="flex-grow" />}

                <Button className="w-full gap-2 group-hover:bg-secondary" asChild>
                    <Link href={`/courses/${slug}`} aria-label={`${tr("View details for", "विवरण देखें:")} ${title}`}>
                        {tr("View details", "विवरण देखें")} <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                </Button>
            </div>
        </div>
    );
}
