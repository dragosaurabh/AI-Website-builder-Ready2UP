"use client";

import React, { useState, useRef, useCallback } from "react";
import { motion, AnimatePresence, useMotionValueEvent, useScroll } from "framer-motion";

/* ─── Nav links ─── */
const NAV_LINKS = [
    { label: "Features", href: "/#features" },
    { label: "Templates", href: "/templates" },
    { label: "Pricing", href: "/pricing" },
    { label: "How It Works", href: "/#how-it-works" },
    { label: "FAQ", href: "/#faq" },
];

/* ─── Logo ─── */
function Logo() {
    return (
        <a href="/" className="flex items-center gap-2.5 no-underline shrink-0 group">
            <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#4F46E5] to-[#06B6D4] flex items-center justify-center text-white text-sm font-bold shadow-lg shadow-[#4F46E5]/20 transition-transform group-hover:scale-105">
                S
            </span>
            <span className="text-xl font-extrabold text-white leading-none tracking-tight">
                SiteNest
            </span>
        </a>
    );
}

/* ─── Mobile menu ─── */
function MobileMenu({
    open,
    onClose,
}: {
    open: boolean;
    onClose: () => void;
}) {
    return (
        <AnimatePresence>
            {open && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
                    />
                    <motion.div
                        initial={{ opacity: 0, x: "100%" }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: "100%" }}
                        transition={{ type: "spring", damping: 30, stiffness: 300 }}
                        className="fixed top-0 right-0 bottom-0 w-[300px] bg-[#0a0a14]/95 backdrop-blur-2xl border-l border-white/10 z-50 flex flex-col"
                    >
                        {/* Close button */}
                        <div className="flex justify-end p-6">
                            <button
                                onClick={onClose}
                                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition"
                                aria-label="Close menu"
                            >
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>

                        {/* Nav links */}
                        <nav className="flex-1 px-6">
                            <ul className="flex flex-col gap-1 list-none">
                                {NAV_LINKS.map((link, i) => (
                                    <motion.li
                                        key={link.label}
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: i * 0.05 + 0.1 }}
                                    >
                                        <a
                                            href={link.href}
                                            onClick={onClose}
                                            className="block text-lg font-medium text-white/70 hover:text-white py-3 px-4 rounded-xl hover:bg-white/5 transition-all no-underline"
                                        >
                                            {link.label}
                                        </a>
                                    </motion.li>
                                ))}
                            </ul>
                        </nav>

                        {/* Bottom CTAs */}
                        <div className="p-6 space-y-3 border-t border-white/10">
                            <a
                                href="/dashboard"
                                onClick={onClose}
                                className="block text-center text-sm font-medium text-white/60 hover:text-white py-3 rounded-xl border border-white/10 hover:border-white/20 transition no-underline"
                            >
                                Login
                            </a>
                            <a
                                href="/onboarding"
                                onClick={onClose}
                                className="block text-center text-sm font-semibold text-white bg-gradient-to-r from-[#4F46E5] to-[#6366F1] py-3.5 rounded-xl shadow-lg shadow-[#4F46E5]/30 hover:shadow-xl transition no-underline"
                            >
                                Start Your Website
                            </a>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}

/* ═══════════════════════════════════════════
   HEADER — Premium Transparent Sticky
   ═══════════════════════════════════════════ */
export default function Header({
    onAuditClick,
}: {
    onAuditClick?: () => void;
    variant?: string;
    whatsappNumber?: string;
}) {
    const [mobileOpen, setMobileOpen] = useState(false);
    const [headerVisible, setHeaderVisible] = useState(true);
    const [scrolledPast, setScrolledPast] = useState(false);
    const lastScrollY = useRef(0);
    const { scrollY } = useScroll();

    /* Sticky auto-hide on scroll down, reappear on scroll up */
    useMotionValueEvent(scrollY, "change", (latest) => {
        const diff = latest - lastScrollY.current;
        if (diff > 5 && latest > 100) {
            setHeaderVisible(false);
            setMobileOpen(false);
        } else if (diff < -5) {
            setHeaderVisible(true);
        }
        setScrolledPast(latest > 50);
        lastScrollY.current = latest;
    });

    const closeMobile = useCallback(() => setMobileOpen(false), []);

    return (
        <>
            {/* Skip-to-content */}
            <a
                href="#main-content"
                className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-[100] focus:bg-[#4F46E5] focus:text-white focus:px-4 focus:py-2 focus:rounded-lg focus:text-sm focus:font-semibold"
            >
                Skip to main content
            </a>

            <motion.header
                initial={{ y: 0 }}
                animate={{ y: headerVisible ? 0 : -100 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolledPast
                        ? "bg-[#0a0a14]/80 backdrop-blur-2xl border-b border-white/[0.06] shadow-2xl shadow-black/10"
                        : "bg-transparent border-b border-transparent"
                    }`}
                role="banner"
            >
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-[72px]">
                    {/* Logo */}
                    <Logo />

                    {/* Center nav */}
                    <nav aria-label="Main navigation" className="hidden md:block">
                        <ul className="flex items-center gap-1 list-none bg-white/[0.06] backdrop-blur-sm rounded-full px-2 py-1.5 border border-white/[0.08]">
                            {NAV_LINKS.map((link) => (
                                <li key={link.label}>
                                    <a
                                        href={link.href}
                                        className="relative text-[13px] font-medium text-white/60 hover:text-white px-4 py-2 rounded-full transition-colors no-underline group"
                                    >
                                        {link.label}
                                        {/* Hover underline glow */}
                                        <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-gradient-to-r from-[#4F46E5] to-[#06B6D4] rounded-full transition-all duration-300 group-hover:w-3/4 opacity-0 group-hover:opacity-100" />
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    {/* Right CTAs */}
                    <div className="hidden md:flex items-center gap-3">
                        <a
                            href="/dashboard"
                            className="text-[13px] font-medium text-white/50 hover:text-white px-4 py-2 rounded-lg transition-colors no-underline"
                        >
                            Login
                        </a>
                        <motion.a
                            href="/onboarding"
                            className="relative text-[13px] font-semibold text-white bg-gradient-to-r from-[#4F46E5] to-[#6366F1] px-5 py-2.5 rounded-xl overflow-hidden no-underline group"
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.97 }}
                        >
                            {/* Shimmer effect */}
                            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                            <span className="relative z-10">Start Your Website</span>
                        </motion.a>
                    </div>

                    {/* Mobile hamburger */}
                    <button
                        className="md:hidden flex flex-col gap-[5px] p-2 rounded-lg hover:bg-white/10 transition-colors"
                        onClick={() => setMobileOpen(!mobileOpen)}
                        aria-label="Toggle menu"
                        aria-expanded={mobileOpen}
                    >
                        <span className={`w-[22px] h-[2px] bg-white rounded transition-all ${mobileOpen ? "rotate-45 translate-y-[7px]" : ""}`} />
                        <span className={`w-[22px] h-[2px] bg-white rounded transition-all ${mobileOpen ? "opacity-0" : ""}`} />
                        <span className={`w-[22px] h-[2px] bg-white rounded transition-all ${mobileOpen ? "-rotate-45 -translate-y-[7px]" : ""}`} />
                    </button>
                </div>
            </motion.header>

            {/* Mobile menu */}
            <MobileMenu open={mobileOpen} onClose={closeMobile} />

            {/* Floating mobile CTA pill on scroll */}
            <AnimatePresence>
                {scrolledPast && !mobileOpen && (
                    <motion.a
                        href="/onboarding"
                        initial={{ y: 80, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: 80, opacity: 0 }}
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                        className="md:hidden fixed bottom-6 left-4 right-4 z-50 flex items-center justify-center gap-2 bg-gradient-to-r from-[#4F46E5] to-[#6366F1] text-white font-semibold py-3.5 rounded-2xl shadow-2xl shadow-[#4F46E5]/40 no-underline text-sm"
                    >
                        Start Your Website →
                    </motion.a>
                )}
            </AnimatePresence>
        </>
    );
}
