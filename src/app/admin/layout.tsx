"use client";

import React from "react";
import DashboardSidebar from "@/components/layout/DashboardSidebar";
import { usePathname } from "next/navigation";

const ADMIN_SECTIONS = [
    {
        title: "Admin",
        items: [
            { label: "Overview", icon: "📊", href: "/admin" },
            { label: "Customers", icon: "👥", href: "/admin/customers" },
            { label: "Subscriptions", icon: "💳", href: "/admin/customers" },
        ],
    },
    {
        title: "Content",
        items: [
            { label: "Templates", icon: "🎨", href: "/admin/templates" },
            { label: "Websites", icon: "🌐", href: "/admin/customers" },
        ],
    },
    {
        title: "Support",
        items: [
            { label: "Tickets", icon: "🎫", href: "/admin/tickets" },
            { label: "Analytics", icon: "📈", href: "/admin" },
        ],
    },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();

    return (
        <div className="flex min-h-screen bg-gray-50">
            <DashboardSidebar sections={ADMIN_SECTIONS} currentPath={pathname} />
            <main className="flex-1 md:ml-[260px] p-6 lg:p-8 pt-16 md:pt-8">
                {children}
            </main>
        </div>
    );
}
