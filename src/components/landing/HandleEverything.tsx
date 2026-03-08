"use client";

import React from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const ITEMS = [
    { icon: "🎨", title: "Website Design", desc: "Professional, industry-specific design customized to your brand and business goals." },
    { icon: "☁️", title: "Hosting & SSL", desc: "Fast, secure cloud hosting with auto-renewed SSL certificates — always included." },
    { icon: "🔒", title: "Security", desc: "Monthly security updates, backups, and monitoring to keep your site safe." },
    { icon: "🔍", title: "SEO Setup", desc: "Basic SEO configuration so customers can find you on Google from day one." },
    { icon: "🔄", title: "Updates", desc: "Monthly content and feature updates — just tell us what you need changed." },
    { icon: "🤝", title: "Support", desc: "Real humans respond to your questions — not chatbots, not forums. Fast." },
];

export default function HandleEverything() {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: "-80px" });

    return (
        <section className="py-24 lg:py-32 bg-[#FAFBFF] relative overflow-hidden">
            {/* Subtle background accents */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#4F46E5]/[0.03] rounded-full blur-[120px] -translate-y-1/2" aria-hidden="true" />
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#06B6D4]/[0.03] rounded-full blur-[100px] translate-y-1/2" aria-hidden="true" />

            <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10" ref={ref}>
                {/* Section header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <span className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#4F46E5] bg-[#4F46E5]/8 border border-[#4F46E5]/10 px-4 py-2 rounded-full mb-5">
                        Zero Hassle
                    </span>
                    <h2 className="text-3xl lg:text-[2.75rem] font-extrabold text-gray-900 leading-tight mb-4">
                        We Handle Everything
                    </h2>
                    <p className="text-lg text-gray-500 max-w-xl mx-auto leading-relaxed">
                        From domain registration to monthly updates — sit back while we take care of it all.
                    </p>
                </motion.div>

                {/* Cards grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {ITEMS.map((item, i) => (
                        <motion.div
                            key={item.title}
                            initial={{ opacity: 0, y: 30 }}
                            animate={inView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.5, delay: i * 0.08 }}
                        >
                            <div className="group relative bg-white rounded-2xl border border-gray-200/60 p-7 hover:border-[#4F46E5]/20 hover:shadow-xl hover:shadow-[#4F46E5]/[0.04] transition-all duration-300 h-full">
                                {/* Hover gradient */}
                                <div className="absolute inset-0 bg-gradient-to-br from-[#4F46E5]/[0.02] to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />

                                <span className="relative text-3xl mb-4 block group-hover:scale-110 transition-transform duration-300">
                                    {item.icon}
                                </span>
                                <h3 className="relative text-base font-bold text-gray-900 mb-2">
                                    {item.title}
                                </h3>
                                <p className="relative text-sm text-gray-500 leading-relaxed">
                                    {item.desc}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
