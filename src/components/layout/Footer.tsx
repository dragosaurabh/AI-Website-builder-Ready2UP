import React from "react";

const LINKS = {
    Product: [
        { label: "Features", href: "/#features" },
        { label: "Templates", href: "/templates" },
        { label: "Pricing", href: "/pricing" },
        { label: "Dashboard", href: "/dashboard" },
    ],
    Company: [
        { label: "About", href: "#" },
        { label: "Blog", href: "#" },
        { label: "Careers", href: "#" },
        { label: "Contact", href: "#" },
    ],
    Support: [
        { label: "Help Center", href: "#" },
        { label: "Terms of Service", href: "#" },
        { label: "Privacy Policy", href: "#" },
        { label: "Status", href: "#" },
    ],
    Legal: [
        { label: "Privacy", href: "#" },
        { label: "Terms", href: "#" },
        { label: "Cookies", href: "#" },
    ],
};

export default function Footer() {
    return (
        <footer className="bg-[#06060e] text-gray-400 pt-20 pb-10 relative overflow-hidden">
            {/* Subtle gradient accent */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[1px] bg-gradient-to-r from-transparent via-[#4F46E5]/30 to-transparent" />

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                {/* Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-10 mb-16">
                    {/* Brand column */}
                    <div className="col-span-2 sm:col-span-3 lg:col-span-1 mb-4 lg:mb-0">
                        <a href="/" className="flex items-center gap-2.5 text-xl font-extrabold text-white no-underline mb-5 group">
                            <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#4F46E5] to-[#06B6D4] flex items-center justify-center text-white text-sm font-bold shadow-lg shadow-[#4F46E5]/20 group-hover:scale-105 transition-transform">
                                S
                            </span>
                            SiteNest
                        </a>
                        <p className="text-sm text-gray-500 leading-relaxed max-w-[260px]">
                            We build and manage your business website so you can focus on what matters — your customers.
                        </p>
                    </div>

                    {/* Link columns */}
                    {Object.entries(LINKS).map(([title, links]) => (
                        <div key={title}>
                            <h4 className="text-[13px] font-semibold text-white/60 uppercase tracking-wider mb-5">
                                {title}
                            </h4>
                            <ul className="flex flex-col gap-3.5 list-none">
                                {links.map((l) => (
                                    <li key={l.label}>
                                        <a href={l.href} className="text-sm text-gray-500 no-underline hover:text-white transition-colors duration-200">
                                            {l.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Divider */}
                <div className="h-px bg-white/[0.06] mb-8" />

                {/* Bottom */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-sm text-gray-600">
                        © {new Date().getFullYear()} SiteNest. All rights reserved.
                    </p>
                    <div className="flex items-center gap-5">
                        <a href="#" className="text-gray-600 hover:text-white transition-colors duration-200 text-sm" aria-label="Twitter">𝕏</a>
                        <a href="#" className="text-gray-600 hover:text-white transition-colors duration-200 text-sm" aria-label="LinkedIn">in</a>
                        <a href="#" className="text-gray-600 hover:text-white transition-colors duration-200 text-sm" aria-label="Instagram">IG</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
