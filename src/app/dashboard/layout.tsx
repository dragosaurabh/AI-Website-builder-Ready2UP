"use client";

import React from "react";
import DashboardSidebar from "@/components/layout/DashboardSidebar";
import { usePathname } from "next/navigation";

const DASHBOARD_SECTIONS = [
    {
        title: "Main",
        items: [
            { label: "Overview", icon: "📊", href: "/dashboard" },
            { label: "Website", icon: "🌐", href: "/dashboard/website" },
            { label: "Leads", icon: "📋", href: "/dashboard/leads" },
        ],
    },
    {
        title: "Account",
        items: [
            { label: "Settings", icon: "⚙️", href: "/dashboard/settings" },
            { label: "Billing", icon: "💳", href: "/dashboard/settings" },
        ],
    },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();

    return (
        <div className="flex min-h-screen bg-gray-50">
            <DashboardSidebar sections={DASHBOARD_SECTIONS} currentPath={pathname} />
            <main className="flex-1 md:ml-[260px] p-6 lg:p-8 pt-16 md:pt-8">
                {/* Top bar */}
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Welcome back, John 👋</h1>
                        <p className="text-sm text-gray-500">Here&apos;s what&apos;s happening with your website.</p>
                    </div>
                    <a
                        href="/dashboard/website"
                        className="hidden sm:inline-flex items-center gap-2 bg-primary text-white text-sm font-semibold px-5 py-2.5 rounded-xl hover:bg-primary-700 transition no-underline"
                    >
                        Edit Website
                    </a>
                </div>
                {children}
            </main>
        </div>
    );
}
