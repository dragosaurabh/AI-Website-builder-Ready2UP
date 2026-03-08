"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

const FEATURES = [
    { icon: "📊", title: "Lead Capture", desc: "Collect visitor details with smart forms that integrate directly with your business." },
    { icon: "📈", title: "Analytics Dashboard", desc: "Track visitors, leads, and conversions with a built-in dashboard. Know what works." },
    { icon: "📅", title: "Booking Systems", desc: "Let customers book appointments directly from your website — 24/7." },
    { icon: "💳", title: "Payments Integration", desc: "Accept online payments through Razorpay. Seamless checkout experience." },
    { icon: "💬", title: "WhatsApp Chat", desc: "Add a WhatsApp button so customers can reach you instantly with one tap." },
    { icon: "📧", title: "Email Notifications", desc: "Get instant email alerts when customers submit forms or make bookings." },
];

export default function Features() {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: "-80px" });

    return (
        <section className="py-24 lg:py-32 bg-[#FAFBFF] relative overflow-hidden" id="features">
            {/* Background accents */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#10B981]/[0.03] rounded-full blur-[120px]" aria-hidden="true" />

            <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10" ref={ref}>
                {/* Section header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <span className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#10B981] bg-[#10B981]/8 border border-[#10B981]/10 px-4 py-2 rounded-full mb-5">
                        Growth Features
                    </span>
                    <h2 className="text-3xl lg:text-[2.75rem] font-extrabold text-gray-900 leading-tight mb-4">
                        Built to Grow Your Business
                    </h2>
                    <p className="text-lg text-gray-500 max-w-xl mx-auto leading-relaxed">
                        Every feature is designed to help local businesses succeed online.
                    </p>
                </motion.div>

                {/* Floating widget cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {FEATURES.map((f, i) => (
                        <motion.div
                            key={f.title}
                            initial={{ opacity: 0, y: 30 }}
                            animate={inView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.5, delay: i * 0.08 }}
                        >
                            <motion.div
                                className="group relative bg-white rounded-2xl border border-gray-200/60 p-7 h-full cursor-default"
                                whileHover={{ y: -6, transition: { duration: 0.25 } }}
                            >
                                {/* Gradient border on hover */}
                                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#4F46E5]/[0.06] via-[#06B6D4]/[0.03] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                <div className="absolute inset-[1px] rounded-2xl bg-white group-hover:shadow-xl group-hover:shadow-[#4F46E5]/[0.05] transition-shadow duration-300" />

                                <div className="relative">
                                    <span className="text-3xl mb-4 block group-hover:scale-110 transition-transform duration-300">
                                        {f.icon}
                                    </span>
                                    <h3 className="text-base font-bold text-gray-900 mb-2">{f.title}</h3>
                                    <p className="text-sm text-gray-500 leading-relaxed">{f.desc}</p>
                                </div>
                            </motion.div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
