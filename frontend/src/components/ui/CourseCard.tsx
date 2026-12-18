"use client";

import Link from "next/link";
import { Clock, Tag, CheckCircle, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { resolveApiUrl } from "@/lib/api";
import { useLang } from "@/contexts/LanguageContext";
import { hiCourse } from "@/lib/courseHi";
import { PRICE_LABEL, PRICE_LABEL_HI, EMI_NOTE, EMI_NOTE_HI, TERMS_NOTE, TERMS_NOTE_HI } from "@/lib/constants";

interface CourseCardProps {
    slug: string;
    title: string;
    category: string;
    duration: string;
    image: string;
    features: string[];
    isEnrolled?: boolean;
}

// Prices are not shown on the site. Visitors are asked to contact admissions for the latest fees.
export function CourseCard({ slug, title: titleEn, category, duration: durationEn, image, features: featuresEn, isEnrolled }: CourseCardProps) {
    const { tr } = useLang();
    // Course text is stored in English. hiCourse gives the Hindi line, or the English one if none exists yet.
    const title = tr(titleEn, hiCourse(titleEn));
    const duration = durationEn ? tr(durationEn, hiCourse(durationEn)) : "";
    const features = featuresEn.map((f) => tr(f, hiCourse(f)));

    return (
        <div className="group bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-md transition-shadow flex flex-col h-full">
            {/* Photo only when the course has one. Without it the card starts with the badges, no placeholder. */}
            {image && (
                <div className="relative h-48 bg-slate-200 overflow-hidden">
                    {/* Course images are served by the API, which next/image isn't configured for */}
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={resolveApiUrl(image)} alt={title} loading="lazy" className="w-full h-full object-cover" />
                </div>
            )}

            <div className="p-6 flex flex-col flex-grow">
                <div className="flex flex-wrap items-center gap-2 mb-3">
                    <span className="px-3 py-1 w-fit text-xs font-semibold bg-primary/10 text-primary rounded-full">
                        {tr(category, hiCourse(category))}
                    </span>
                    {isEnrolled && (
                        <span className="px-3 py-1 w-fit text-xs font-semibold bg-green-600 text-white rounded-full flex items-center gap-1.5">
                            <CheckCircle size={14} aria-hidden="true" />
                            {tr("Enrolled", "नामांकित")}
                        </span>
                    )}
                </div>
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
                <p className="mb-4 -mt-2 text-xs font-semibold text-secondary">
                    {tr(EMI_NOTE, EMI_NOTE_HI)}
                    <span className="font-normal text-slate-500"> · {tr(TERMS_NOTE, TERMS_NOTE_HI)}</span>
                </p>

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
