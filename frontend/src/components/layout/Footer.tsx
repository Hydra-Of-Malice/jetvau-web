"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { COMPANY_INFO, NAV_LINKS, PHONE_HREF } from "@/lib/constants";
import { apiGet } from "@/lib/api";
import { sortCourses } from "@/lib/courseOrder";
import { useLang } from "@/contexts/LanguageContext";
import { hiCourse } from "@/lib/courseHi";

interface CourseLink {
    _id: string;
    slug: string;
    title: string;
}

export function Footer() {
    const [courses, setCourses] = useState<CourseLink[]>([]);
    const { lang, tr } = useLang();
    const { instagram, linkedin, facebook } = COMPANY_INFO.socials;

    useEffect(() => {
        apiGet("/courses")
            .then((data) => setCourses(sortCourses(data.courses || [])))
            .catch(() => { });
    }, []);

    return (
        <footer className="bg-slate-900 text-slate-300 pt-16 pb-8">
            <div className="container">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

                    {/* Brand */}
                    <div className="space-y-4">
                        <div className="flex items-center gap-3">
                            <span className="flex h-12 w-14 items-center justify-center rounded-lg bg-white p-1.5">
                                <Image src="/images/logo-mark.png" alt="" width={681} height={556} className="h-full w-auto" />
                            </span>
                            <h3 className="text-2xl font-bold text-white tracking-tight">{COMPANY_INFO.name}</h3>
                        </div>
                        <p className="text-sm leading-relaxed max-w-xs">
                            {tr(
                                "Govt (DGCA) authorized drone training center in Jabalpur, Madhya Pradesh.",
                                "जबलपुर, मध्य प्रदेश में सरकारी (DGCA) अधिकृत ड्रोन प्रशिक्षण केंद्र।"
                            )}
                        </p>
                        {(facebook || instagram || linkedin) && (
                            <div className="flex gap-4 pt-2">
                                {facebook && <a href={facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="hover:text-secondary transition-colors"><Facebook size={20} aria-hidden="true" /></a>}
                                {instagram && <a href={instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="hover:text-secondary transition-colors"><Instagram size={20} aria-hidden="true" /></a>}
                                {linkedin && <a href={linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-secondary transition-colors"><Linkedin size={20} aria-hidden="true" /></a>}
                            </div>
                        )}
                    </div>

                    {/* Quick Links */}
                    <div className="space-y-4">
                        <h4 className="text-lg font-semibold text-white">{tr("Quick links", "उपयोगी लिंक")}</h4>
                        <ul className="space-y-2">
                            {NAV_LINKS.map((link) => (
                                <li key={link.href}>
                                    <Link href={link.href} className="text-sm hover:text-secondary transition-colors">
                                        {lang === "hi" ? link.hi : link.name}
                                    </Link>
                                </li>
                            ))}
                            <li>
                                <Link href="/instructors" className="text-sm hover:text-secondary transition-colors">
                                    {tr("Instructors", "प्रशिक्षक")}
                                </Link>
                            </li>
                            <li>
                                <Link href="/privacy" className="text-sm hover:text-secondary transition-colors">{tr("Privacy policy", "गोपनीयता नीति")}</Link>
                            </li>
                            <li>
                                <Link href="/terms" className="text-sm hover:text-secondary transition-colors">{tr("Terms and conditions", "नियम और शर्तें")}</Link>
                            </li>
                        </ul>
                    </div>

                    {/* Courses */}
                    <div className="space-y-4">
                        <h4 className="text-lg font-semibold text-white">{tr("Our courses", "हमारे कोर्स")}</h4>
                        <ul className="space-y-2">
                            {courses.length > 0 ? (
                                courses.map((course) => (
                                    <li key={course._id}>
                                        <Link href={`/courses/${course.slug}`} className="text-sm hover:text-secondary transition-colors">
                                            {tr(course.title, hiCourse(course.title))}
                                        </Link>
                                    </li>
                                ))
                            ) : (
                                <li>
                                    <Link href="/courses" className="text-sm hover:text-secondary transition-colors">
                                        {tr("View all courses", "सभी कोर्स देखें")}
                                    </Link>
                                </li>
                            )}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div className="space-y-4">
                        <h4 className="text-lg font-semibold text-white">{tr("Contact us", "संपर्क करें")}</h4>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3">
                                <MapPin size={20} className="text-secondary shrink-0 mt-1" />
                                <span className="text-sm">{tr(COMPANY_INFO.location, COMPANY_INFO.locationHi)}</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone size={20} className="text-secondary shrink-0" />
                                <a href={PHONE_HREF} className="text-sm hover:text-white">{COMPANY_INFO.phone}</a>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail size={20} className="text-secondary shrink-0" />
                                <span className="flex min-w-0 flex-col break-all text-sm">
                                    <a href={`mailto:${COMPANY_INFO.email}`} className="hover:text-white">{COMPANY_INFO.email}</a>
                                    <a href={`mailto:${COMPANY_INFO.secondaryEmail}`} className="hover:text-white">{COMPANY_INFO.secondaryEmail}</a>
                                </span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Copyright */}
                <div className="border-t border-slate-800 pt-8 text-center text-sm text-slate-500">
                    <p>&copy; {new Date().getFullYear()} {COMPANY_INFO.name}. {tr("All rights reserved.", "सर्वाधिकार सुरक्षित।")}</p>
                </div>
            </div>
        </footer>
    );
}
