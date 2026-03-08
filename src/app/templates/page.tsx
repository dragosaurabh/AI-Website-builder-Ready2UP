"use client";

import React, { useState } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const ALL_TEMPLATES = [
    { name: "Restaurant", emoji: "🍽️", cat: "Restaurant", color: "from-amber-100 to-orange-50", features: ["Online menu", "Table booking", "Gallery", "Opening hours", "Google Maps"] },
    { name: "Salon", emoji: "💇", cat: "Salon", color: "from-pink-100 to-rose-50", features: ["Service list", "Online booking", "Gallery", "Pricing table", "WhatsApp chat"] },
    { name: "Gym", emoji: "🏋️", cat: "Gym", color: "from-blue-100 to-indigo-50", features: ["Membership plans", "Schedule", "Trainer profiles", "Gallery", "Trial form"] },
    { name: "Clinic", emoji: "🏥", cat: "Clinic", color: "from-emerald-100 to-green-50", features: ["Doctor profiles", "Appointment form", "Services list", "Location map", "Patient reviews"] },
    { name: "Photographer", emoji: "📸", cat: "Photographer", color: "from-violet-100 to-purple-50", features: ["Portfolio gallery", "Packages", "Booking calendar", "Contact form", "Testimonials"] },
    { name: "Real Estate", emoji: "🏠", cat: "Real Estate", color: "from-red-100 to-rose-50", features: ["Property listings", "Search filters", "Agent profile", "Location maps", "Inquiry form"] },
    { name: "Lawyer", emoji: "⚖️", cat: "Lawyer", color: "from-indigo-100 to-blue-50", features: ["Practice areas", "Attorney profiles", "Consultation form", "Case results", "blog"] },
    { name: "Repair Service", emoji: "🔧", cat: "Repair Service", color: "from-yellow-100 to-amber-50", features: ["Service catalog", "Pricing", "Service areas", "Reviews", "Emergency contact"] },
    { name: "Coaching Institute", emoji: "📚", cat: "Coaching", color: "from-teal-100 to-emerald-50", features: ["Course catalog", "Faculty", "Results", "Enrollment form", "Testimonials"] },
    { name: "Tutor", emoji: "👩‍🏫", cat: "Tutor", color: "from-orange-100 to-yellow-50", features: ["Subjects offered", "Pricing", "Schedule", "Qualifications", "Trial class booking"] },
];

const CATEGORIES = ["All", ...Array.from(new Set(ALL_TEMPLATES.map((t) => t.cat)))];

export default function TemplatesPage() {
    const [filter, setFilter] = useState("All");
    const filtered = filter === "All" ? ALL_TEMPLATES : ALL_TEMPLATES.filter((t) => t.cat === filter);

    return (
        <>
            <Header />
            <main>
                {/* Hero */}
                <section className="bg-gradient-to-b from-primary-50 to-white pt-16 pb-10">
                    <div className="max-w-4xl mx-auto px-6 text-center">
                        <span className="inline-block bg-primary-100 text-primary text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wide mb-4">
                            Templates
                        </span>
                        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
                            Choose Your Template
                        </h1>
                        <p className="text-lg text-gray-500 max-w-xl mx-auto">
                            Professionally designed, mobile-optimized templates built and customized for your specific industry.
                        </p>
                    </div>
                </section>

                {/* Filter bar */}
                <section className="sticky top-[72px] z-40 bg-white border-b border-gray-100 py-4">
                    <div className="max-w-7xl mx-auto px-6 overflow-x-auto">
                        <div className="flex gap-3 min-w-max">
                            {CATEGORIES.map((cat) => (
                                <button
                                    key={cat}
                                    onClick={() => setFilter(cat)}
                                    className={`text-sm font-medium px-4 py-2 rounded-full transition-all whitespace-nowrap ${filter === cat
                                        ? "bg-primary text-white shadow-sm"
                                        : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                                        }`}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Grid */}
                <section className="py-12 bg-white">
                    <div className="max-w-7xl mx-auto px-6">
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                            {filtered.map((t) => (
                                <div
                                    key={t.name}
                                    className="bg-white rounded-2xl border border-gray-200 overflow-hidden hover:-translate-y-1 hover:shadow-elevated hover:border-primary-200 transition-all group"
                                >
                                    <div className={`h-44 bg-gradient-to-br ${t.color} flex items-center justify-center text-5xl group-hover:scale-105 transition-transform`}>
                                        {t.emoji}
                                    </div>
                                    <div className="p-6">
                                        <span className="text-xs font-medium text-gray-500 bg-gray-100 px-2.5 py-0.5 rounded-full uppercase tracking-wide">
                                            {t.cat}
                                        </span>
                                        <h3 className="text-lg font-semibold text-gray-900 mt-2 mb-3">{t.name} Template</h3>

                                        {/* Feature list */}
                                        <p className="text-xs font-medium text-gray-400 uppercase tracking-wide mb-2">Optimized for:</p>
                                        <ul className="flex flex-wrap gap-1.5 mb-5">
                                            {t.features.map((f) => (
                                                <li key={f} className="text-xs bg-primary-50 text-primary-700 px-2 py-0.5 rounded-md">{f}</li>
                                            ))}
                                        </ul>

                                        <div className="flex gap-3">
                                            <button className="text-sm font-medium text-gray-600 border border-gray-300 px-4 py-2 rounded-xl hover:border-primary hover:text-primary transition flex-1">
                                                Preview Demo
                                            </button>
                                            <a href="/onboarding" className="text-sm font-semibold text-white bg-primary px-4 py-2 rounded-xl hover:bg-primary-700 transition no-underline flex-1 text-center">
                                                Use Template
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
