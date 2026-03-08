"use client";

import React, { useState } from "react";

const NAV_LINKS = [
    { label: "Features", href: "/#features" },
    { label: "Templates", href: "/templates" },
    { label: "Pricing", href: "/pricing" },
    { label: "How It Works", href: "/#how-it-works" },
    { label: "FAQ", href: "/#faq" },
];

export default function Navbar() {
    const [open, setOpen] = useState(false);

    return (
        <nav className="sticky top-0 z-50 bg-white/85 backdrop-blur-xl border-b border-gray-100 transition-all">
            <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-[72px]">
                {/* Logo */}
                <a href="/" className="flex items-center gap-2.5 text-xl font-extrabold text-gray-900 no-underline">
                    <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white text-base font-bold">
                        S
                    </span>
                    SiteNest
                </a>

                {/* Desktop links */}
                <ul className="hidden md:flex items-center gap-8 list-none">
                    {NAV_LINKS.map((l) => (
                        <li key={l.label}>
                            <a
                                href={l.href}
                                className="text-sm font-medium text-gray-500 hover:text-primary transition-colors relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-0.5 after:bg-primary after:rounded-sm after:transition-all hover:after:w-full"
                            >
                                {l.label}
                            </a>
                        </li>
                    ))}
                </ul>

                {/* Desktop CTAs */}
                <div className="hidden md:flex items-center gap-3">
                    <a
                        href="/dashboard"
                        className="text-sm font-medium text-gray-600 hover:text-gray-900 px-4 py-2 rounded-lg transition-colors"
                    >
                        Login
                    </a>
                    <a
                        href="/onboarding"
                        className="text-sm font-semibold text-white bg-primary hover:bg-primary-700 px-5 py-2.5 rounded-xl shadow-sm transition-all hover:-translate-y-px"
                    >
                        Start Your Website
                    </a>
                </div>

                {/* Mobile hamburger */}
                <button
                    className="md:hidden flex flex-col gap-[5px] p-2"
                    onClick={() => setOpen(!open)}
                    aria-label="Toggle menu"
                >
                    <span className={`w-[22px] h-[2px] bg-gray-700 rounded transition-all ${open ? "rotate-45 translate-y-[7px]" : ""}`} />
                    <span className={`w-[22px] h-[2px] bg-gray-700 rounded transition-all ${open ? "opacity-0" : ""}`} />
                    <span className={`w-[22px] h-[2px] bg-gray-700 rounded transition-all ${open ? "-rotate-45 -translate-y-[7px]" : ""}`} />
                </button>
            </div>

            {/* Mobile menu */}
            {open && (
                <div className="md:hidden absolute top-[72px] left-0 right-0 bg-white border-b border-gray-200 shadow-lg p-6 animate-fade-up">
                    <ul className="flex flex-col gap-4 list-none mb-6">
                        {NAV_LINKS.map((l) => (
                            <li key={l.label}>
                                <a
                                    href={l.href}
                                    className="text-base font-medium text-gray-700 no-underline"
                                    onClick={() => setOpen(false)}
                                >
                                    {l.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                    <div className="flex flex-col gap-3">
                        <a
                            href="/dashboard"
                            className="text-center text-sm font-medium text-gray-700 border border-gray-300 rounded-xl py-3 no-underline hover:bg-gray-50 transition"
                        >
                            Login
                        </a>
                        <a
                            href="/onboarding"
                            className="text-center text-sm font-semibold text-white bg-primary rounded-xl py-3 no-underline hover:bg-primary-700 transition"
                        >
                            Start Your Website
                        </a>
                    </div>
                </div>
            )}
        </nav>
    );
}
