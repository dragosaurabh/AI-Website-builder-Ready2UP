import React from "react";

const STATS = [
    { label: "Total Customers", value: "1,247", icon: "👥", bg: "bg-primary-100" },
    { label: "Active Subscriptions", value: "1,024", icon: "💳", bg: "bg-accent-50" },
    { label: "Monthly Revenue", value: "₹8,45,000", icon: "💰", bg: "bg-secondary-50" },
    { label: "Open Tickets", value: "12", icon: "🎫", bg: "bg-amber-100" },
];

const REVENUE = [45, 52, 48, 65, 58, 72, 68, 80, 75, 85, 78, 92];

const TICKETS = [
    { title: "Domain not connecting", type: "bg-amber-100", meta: "John Doe · 2 hrs ago", icon: "🔗" },
    { title: "Payment failed", type: "bg-red-100", meta: "Priya Sharma · 4 hrs ago", icon: "💳" },
    { title: "Template change request", type: "bg-amber-100", meta: "Rahul Jain · 1 day ago", icon: "🎨" },
    { title: "SSL issue resolved", type: "bg-green-100", meta: "Sneha Gupta · 2 days ago", icon: "🔒" },
];

export default function AdminOverview() {
    return (
        <>
            <h1 className="text-2xl font-bold text-gray-900 mb-1">Admin Dashboard</h1>
            <p className="text-sm text-gray-500 mb-8">Overview of platform performance and operations.</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
                {STATS.map((s) => (
                    <div key={s.label} className="bg-white rounded-2xl border border-gray-200 p-6 hover:shadow-card transition">
                        <div className={`w-11 h-11 rounded-xl ${s.bg} flex items-center justify-center text-lg mb-3`}>{s.icon}</div>
                        <div className="text-3xl font-extrabold text-gray-900 mb-1">{s.value}</div>
                        <div className="text-sm text-gray-500">{s.label}</div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                <div className="bg-white rounded-2xl border border-gray-200 p-6">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-lg font-semibold text-gray-900">Revenue Overview</h3>
                        <span className="text-sm text-primary font-medium cursor-pointer">Details</span>
                    </div>
                    <div className="h-[180px] flex items-end gap-2 bg-gradient-to-t from-accent-50/50 to-transparent rounded-xl p-3">
                        {REVENUE.map((h, i) => (
                            <div
                                key={i}
                                className={`flex-1 rounded-t-md ${i === REVENUE.length - 1 ? "bg-accent" : "bg-accent-100"}`}
                                style={{ height: `${h}%` }}
                            />
                        ))}
                    </div>
                </div>

                <div className="bg-white rounded-2xl border border-gray-200 p-6">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-lg font-semibold text-gray-900">Recent Tickets</h3>
                        <a href="/admin/tickets" className="text-sm text-primary font-medium no-underline hover:text-primary-700">View All</a>
                    </div>
                    <div className="flex flex-col gap-3">
                        {TICKETS.map((t) => (
                            <div key={t.title} className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition">
                                <div className={`w-9 h-9 rounded-lg ${t.type} flex items-center justify-center text-base flex-shrink-0`}>{t.icon}</div>
                                <div className="flex-1">
                                    <div className="text-sm font-semibold text-gray-900">{t.title}</div>
                                    <div className="text-xs text-gray-500">{t.meta}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </>
    );
}
