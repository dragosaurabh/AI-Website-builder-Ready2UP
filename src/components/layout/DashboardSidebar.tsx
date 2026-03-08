"use client";

import React, { useState } from "react";

interface NavItem {
    label: string;
    icon: string;
    href: string;
}

interface NavSection {
    title: string;
    items: NavItem[];
}

interface Props {
    sections: NavSection[];
    currentPath: string;
}

export default function DashboardSidebar({ sections, currentPath }: Props) {
    const [mobileOpen, setMobileOpen] = useState(false);

    return (
        <>
            {/* Mobile toggle */}
            <button
                className="md:hidden fixed top-4 left-4 z-[60] bg-white border border-gray-200 rounded-xl p-2.5 shadow-sm"
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label="Toggle sidebar"
            >
                <span className="block w-5 h-0.5 bg-gray-700 mb-1" />
                <span className="block w-5 h-0.5 bg-gray-700 mb-1" />
                <span className="block w-5 h-0.5 bg-gray-700" />
            </button>

            {/* Backdrop */}
            {mobileOpen && (
                <div className="md:hidden fixed inset-0 z-[55] bg-black/30" onClick={() => setMobileOpen(false)} />
            )}

            {/* Sidebar */}
            <aside className={`fixed top-0 left-0 h-full w-[260px] bg-white border-r border-gray-200 z-[58] flex flex-col transition-transform md:translate-x-0 ${mobileOpen ? "translate-x-0" : "-translate-x-full"}`}>
                {/* Logo */}
                <div className="h-[72px] flex items-center gap-2.5 px-6 border-b border-gray-100">
                    <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white text-sm font-bold">S</span>
                    <span className="text-lg font-extrabold text-gray-900">SiteNest</span>
                </div>

                {/* Nav */}
                <nav className="flex-1 overflow-y-auto px-4 py-5">
                    {sections.map((s) => (
                        <div key={s.title} className="mb-6">
                            <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider px-3 mb-2">
                                {s.title}
                            </p>
                            <ul className="flex flex-col gap-0.5 list-none">
                                {s.items.map((item) => {
                                    const isActive = currentPath === item.href;
                                    return (
                                        <li key={item.label}>
                                            <a
                                                href={item.href}
                                                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all no-underline ${isActive
                                                        ? "bg-primary-50 text-primary"
                                                        : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                                                    }`}
                                                onClick={() => setMobileOpen(false)}
                                            >
                                                <span className="text-base">{item.icon}</span>
                                                {item.label}
                                            </a>
                                        </li>
                                    );
                                })}
                            </ul>
                        </div>
                    ))}
                </nav>

                {/* User */}
                <div className="p-4 border-t border-gray-100">
                    <div className="flex items-center gap-3 px-2">
                        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary-200 to-secondary-50 flex items-center justify-center text-sm font-bold text-primary">
                            JD
                        </div>
                        <div>
                            <p className="text-sm font-semibold text-gray-900 leading-tight">John Doe</p>
                            <p className="text-xs text-gray-400">Growth Plan</p>
                        </div>
                    </div>
                </div>
            </aside>
        </>
    );
}
