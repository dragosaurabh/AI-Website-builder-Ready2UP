"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

const TEMPLATES = [
    { name: "Restaurant", emoji: "🍽️", gradient: "from-amber-500/10 to-orange-500/5", border: "hover:border-amber-300/40", features: ["Menu display", "Reservations", "Gallery"] },
    { name: "Salon", emoji: "💇", gradient: "from-pink-500/10 to-rose-500/5", border: "hover:border-pink-300/40", features: ["Booking", "Services", "Gallery"] },
    { name: "Gym", emoji: "🏋️", gradient: "from-blue-500/10 to-indigo-500/5", border: "hover:border-blue-300/40", features: ["Classes", "Membership", "Trainers"] },
    { name: "Clinic", emoji: "🏥", gradient: "from-emerald-500/10 to-green-500/5", border: "hover:border-emerald-300/40", features: ["Appointments", "Services", "Team"] },
    { name: "Photographer", emoji: "📸", gradient: "from-violet-500/10 to-purple-500/5", border: "hover:border-violet-300/40", features: ["Portfolio", "Pricing", "Booking"] },
    { name: "Real Estate", emoji: "🏠", gradient: "from-red-500/10 to-rose-500/5", border: "hover:border-red-300/40", features: ["Listings", "Contact", "Virtual tours"] },
];

export default function TemplatesPreview() {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: "-80px" });

    return (
        <section className="py-24 lg:py-32 relative overflow-hidden" id="templates">
            <div className="max-w-6xl mx-auto px-4 sm:px-6" ref={ref}>
                {/* Section header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <span className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#4F46E5] bg-[#4F46E5]/8 border border-[#4F46E5]/10 px-4 py-2 rounded-full mb-5">
                        Industry Templates
                    </span>
                    <h2 className="text-3xl lg:text-[2.75rem] font-extrabold text-gray-900 leading-tight mb-4">
                        Designed for Your Industry
                    </h2>
                    <p className="text-lg text-gray-500 max-w-xl mx-auto leading-relaxed">
                        Professional templates tailored to local businesses. We customize every element to fit your brand.
                    </p>
                </motion.div>

                {/* Template cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {TEMPLATES.map((t, i) => (
                        <motion.div
                            key={t.name}
                            initial={{ opacity: 0, y: 30 }}
                            animate={inView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.5, delay: i * 0.08 }}
                        >
                            <motion.div
                                className={`group bg-white rounded-2xl border border-gray-200/60 overflow-hidden cursor-pointer ${t.border} transition-all duration-300`}
                                whileHover={{ y: -8, transition: { duration: 0.25 } }}
                            >
                                {/* Preview area with gradient */}
                                <div className={`relative h-44 bg-gradient-to-br ${t.gradient} flex items-center justify-center overflow-hidden`}>
                                    <span className="text-6xl group-hover:scale-125 transition-transform duration-500">
                                        {t.emoji}
                                    </span>
                                    {/* Floating decorative elements */}
                                    <div className="absolute top-3 right-3 w-8 h-8 rounded-lg bg-white/30 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center text-[10px]">
                                        🔍
                                    </div>
                                    <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-white to-transparent" />
                                </div>

                                {/* Content */}
                                <div className="p-5">
                                    <h3 className="text-base font-bold text-gray-900 mb-2">{t.name}</h3>
                                    <div className="flex flex-wrap gap-1.5 mb-4">
                                        {t.features.map((f) => (
                                            <span key={f} className="text-[11px] font-medium text-gray-500 bg-gray-100 px-2.5 py-1 rounded-full">
                                                {f}
                                            </span>
                                        ))}
                                    </div>
                                    <div className="flex gap-4">
                                        <a href={`/templates#${t.name.toLowerCase()}`} className="text-sm font-semibold text-[#4F46E5] hover:text-[#4338CA] transition no-underline">
                                            Preview →
                                        </a>
                                        <a href="/onboarding" className="text-sm font-medium text-gray-400 hover:text-gray-700 transition no-underline">
                                            Use Template
                                        </a>
                                    </div>
                                </div>
                            </motion.div>
                        </motion.div>
                    ))}
                </div>

                {/* View all link */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={inView ? { opacity: 1 } : {}}
                    transition={{ duration: 0.5, delay: 0.6 }}
                    className="text-center mt-12"
                >
                    <a href="/templates" className="inline-flex items-center gap-2 text-sm font-semibold text-[#4F46E5] hover:text-[#4338CA] transition no-underline bg-[#4F46E5]/5 hover:bg-[#4F46E5]/10 px-6 py-3 rounded-full">
                        View all templates →
                    </a>
                </motion.div>
            </div>
        </section>
    );
}
