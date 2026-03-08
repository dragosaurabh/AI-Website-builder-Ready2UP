import React from "react";

const SECTIONS = [
    { name: "Hero Section", icon: "🏠", status: "Published", lastEdit: "2 days ago" },
    { name: "About Us", icon: "ℹ️", status: "Published", lastEdit: "5 days ago" },
    { name: "Services", icon: "🔧", status: "Published", lastEdit: "1 week ago" },
    { name: "Gallery", icon: "🖼️", status: "Draft", lastEdit: "3 days ago" },
    { name: "Contact", icon: "📞", status: "Published", lastEdit: "1 week ago" },
    { name: "Testimonials", icon: "💬", status: "Published", lastEdit: "2 weeks ago" },
];

export default function WebsitePage() {
    return (
        <>
            <h2 className="text-2xl font-bold text-gray-900 mb-1">Website Management</h2>
            <p className="text-sm text-gray-500 mb-8">Edit pages, manage content, and update your website sections.</p>

            <div className="flex flex-col gap-4">
                {SECTIONS.map((s) => (
                    <div key={s.name} className="bg-white border border-gray-200 rounded-2xl p-5 flex items-center justify-between hover:shadow-card hover:border-primary-200 transition">
                        <div className="flex items-center gap-4">
                            <div className="w-11 h-11 rounded-xl bg-primary-50 flex items-center justify-center text-lg">{s.icon}</div>
                            <div>
                                <div className="text-sm font-semibold text-gray-900">{s.name}</div>
                                <div className="text-xs text-gray-500">{s.status} · Last edited {s.lastEdit}</div>
                            </div>
                        </div>
                        <div className="flex gap-2">
                            <button className="text-sm font-medium text-gray-600 border border-gray-200 px-4 py-2 rounded-xl hover:border-primary hover:text-primary transition">Edit</button>
                            <button className="text-sm font-medium text-gray-500 px-3 py-2 hover:text-gray-700 transition">Preview</button>
                        </div>
                    </div>
                ))}
            </div>
        </>
    );
}
