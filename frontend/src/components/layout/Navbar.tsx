"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Languages } from "lucide-react";
import { NAV_LINKS, COMPANY_INFO } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { useLang } from "@/contexts/LanguageContext";

export function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const pathname = usePathname();
    const { lang, setLang, tr } = useLang();
    const toggleLang = () => setLang(lang === "hi" ? "en" : "hi");

    // Close the mobile menu when the route changes
    useEffect(() => {
        setIsOpen(false);
    }, [pathname]);

    return (
        <nav className="sticky top-0 z-50 w-full border-b border-gray-100 bg-white/80 backdrop-blur-md">
            <div className="container flex h-20 items-center justify-between">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-3" aria-label={COMPANY_INFO.name}>
                    <Image src="/images/logo-mark.png" alt="" width={681} height={556} priority className="h-10 w-auto" />
                    <span className="flex flex-col leading-none" aria-hidden="true">
                        <span className="text-xl font-extrabold tracking-tight text-[#0B2A55]">JETVAU</span>
                        <span className="mt-1 text-[10px] font-semibold tracking-[0.32em] text-[#F5883A]">AEROSPACE</span>
                    </span>
                </Link>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-8">
                    {NAV_LINKS.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            aria-current={pathname === link.href ? "page" : undefined}
                            className={cn(
                                "text-sm font-medium transition-colors hover:text-secondary",
                                pathname === link.href ? "text-secondary font-semibold" : "text-gray-600"
                            )}
                        >
                            {lang === "hi" ? link.hi : link.name}
                        </Link>
                    ))}

                    <button
                        type="button"
                        onClick={toggleLang}
                        aria-label={lang === "hi" ? "Switch to English" : "हिन्दी में देखें"}
                        className="flex items-center gap-1.5 rounded-lg border border-gray-200 px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
                    >
                        <Languages size={16} aria-hidden="true" />
                        {lang === "hi" ? "English" : "हिन्दी"}
                    </button>

                    <Button variant="secondary" size="sm" asChild>
                        <Link href="/contact">{tr("Enquire now", "पूछताछ करें")}</Link>
                    </Button>
                </div>

                {/* Mobile Toggle */}
                <button
                    type="button"
                    className="md:hidden p-2 text-gray-600"
                    onClick={() => setIsOpen(!isOpen)}
                    aria-label={isOpen ? "Close menu" : "Open menu"}
                    aria-expanded={isOpen}
                    aria-controls="mobile-menu"
                >
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        id="mobile-menu"
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.15, ease: "easeOut" }}
                        className="md:hidden border-b border-gray-100 bg-white"
                    >
                        <div className="container flex flex-col gap-4 py-6">
                            {NAV_LINKS.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    onClick={() => setIsOpen(false)}
                                    aria-current={pathname === link.href ? "page" : undefined}
                                    className={cn(
                                        "text-lg font-medium transition-colors hover:text-secondary",
                                        pathname === link.href ? "text-secondary" : "text-gray-600"
                                    )}
                                >
                                    {lang === "hi" ? link.hi : link.name}
                                </Link>
                            ))}

                            <button
                                type="button"
                                onClick={toggleLang}
                                className="flex items-center gap-2 text-lg font-medium text-gray-600 hover:text-secondary"
                            >
                                <Languages size={20} aria-hidden="true" />
                                {lang === "hi" ? "English" : "हिन्दी"}
                            </button>

                            <Button variant="secondary" className="w-full mt-2" asChild>
                                <Link href="/contact" onClick={() => setIsOpen(false)}>{tr("Enquire now", "पूछताछ करें")}</Link>
                            </Button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
