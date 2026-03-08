"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

const STEPS = [
    { num: "01", title: "Book Your Website", desc: "Fill a quick form with your business details, industry, and preferences.", icon: "📋" },
    { num: "02", title: "Provide Business Info", desc: "Share your logo, photos, and content. Don't have them? We'll help create them.", icon: "📎" },
    { num: "03", title: "We Build the Site", desc: "Our team designs and develops your website. You review and request tweaks.", icon: "⚡" },
    { num: "04", title: "Launch in 48 Hours", desc: "Your website goes live. We handle hosting, SSL, and everything from here.", icon: "🚀" },
];

export default function HowItWorks() {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: "-80px" });

    return (
        <section className="py-24 lg:py-32 relative overflow-hidden" id="how-it-works">
            <div className="max-w-6xl mx-auto px-4 sm:px-6" ref={ref}>
                {/* Section header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <span className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#06B6D4] bg-[#06B6D4]/8 border border-[#06B6D4]/10 px-4 py-2 rounded-full mb-5">
                        Simple Process
                    </span>
                    <h2 className="text-3xl lg:text-[2.75rem] font-extrabold text-gray-900 leading-tight mb-4">
                        How It Works
                    </h2>
                    <p className="text-lg text-gray-500 max-w-xl mx-auto leading-relaxed">
                        From form to live website in 48 hours. No technical knowledge needed.
                    </p>
                </motion.div>

                {/* Timeline */}
                <div className="relative">
                    {/* Animated connecting line (desktop only) */}
                    <div className="hidden lg:block absolute top-[60px] left-[calc(12.5%+24px)] right-[calc(12.5%+24px)] h-[2px] bg-gray-200 z-0">
                        <motion.div
                            className="h-full bg-gradient-to-r from-[#4F46E5] via-[#06B6D4] to-[#10B981]"
                            initial={{ width: "0%" }}
                            animate={inView ? { width: "100%" } : { width: "0%" }}
                            transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
                        />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
                        {STEPS.map((step, i) => (
                            <motion.div
                                key={step.num}
                                initial={{ opacity: 0, y: 40 }}
                                animate={inView ? { opacity: 1, y: 0 } : {}}
                                transition={{ duration: 0.5, delay: i * 0.15 + 0.3 }}
                                className="text-center"
                            >
                                {/* Step number circle */}
                                <div className="relative mx-auto mb-6">
                                    <div className="w-[72px] h-[72px] mx-auto rounded-2xl bg-white border-2 border-gray-100 shadow-lg shadow-gray-200/50 flex items-center justify-center text-3xl hover:scale-110 hover:shadow-xl hover:border-[#4F46E5]/20 transition-all duration-300 group cursor-default">
                                        {step.icon}
                                    </div>
                                    {/* Step badge */}
                                    <span className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-gradient-to-br from-[#4F46E5] to-[#6366F1] flex items-center justify-center text-[10px] font-bold text-white shadow-md">
                                        {step.num}
                                    </span>
                                </div>

                                <h3 className="text-base font-bold text-gray-900 mb-2">{step.title}</h3>
                                <p className="text-sm text-gray-500 leading-relaxed max-w-[220px] mx-auto">{step.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
