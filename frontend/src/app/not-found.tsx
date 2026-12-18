"use client";

import Link from "next/link";
import { useLang } from "@/contexts/LanguageContext";

export default function NotFound() {
    const { tr } = useLang();

    return (
        <div className="min-h-[60vh] flex flex-col items-center justify-center px-4 text-center">
            <h1 className="text-3xl font-bold text-slate-900 mb-3">{tr("Page not found", "पेज नहीं मिला")}</h1>
            <p className="text-slate-600 mb-6">
                {tr("This page could not be found.", "यह पेज नहीं मिल सका।")}
            </p>
            <Link href="/" className="font-semibold text-secondary hover:underline">
                {tr("Go to the home page", "होम पेज पर जाएं")}
            </Link>
        </div>
    );
}
