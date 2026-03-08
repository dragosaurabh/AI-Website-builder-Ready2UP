"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

export default function CTA() {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: "-80px" });

    return (
        <section className="py-24 lg:py-32" ref={ref}>
            <div className="max-w-5xl mx-auto px-4 sm:px-6">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.7 }}
                >
                    <div className="relative rounded-3xl overflow-hidden bg-[#06060e] px-8 py-20 lg:px-16 lg:py-24 text-center">
                        {/* Gradient orbs */}
                        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[#4F46E5]/15 rounded-full blur-[120px]" />
                        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-[#06B6D4]/10 rounded-full blur-[100px]" />
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[250px] h-[250px] bg-[#10B981]/[0.06] rounded-full blur-[80px]" />

                        {/* Grid overlay */}
                        <div
                            className="absolute inset-0 opacity-[0.04]"
                            style={{
                                backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
                                backgroundSize: "50px 50px",
                            }}
                        />

                        <div className="relative z-10">
                            <h2 className="text-3xl lg:text-5xl font-extrabold text-white mb-5 leading-tight">
                                Ready to Launch
                                <br />
                                <span className="bg-gradient-to-r from-[#4F46E5] via-[#818CF8] to-[#06B6D4] bg-clip-text text-transparent">
                                    Your Website?
                                </span>
                            </h2>
                            <p className="text-lg text-white/40 mb-10 max-w-lg mx-auto">
                                Join 500+ local businesses that trust SiteNest. Launch in 48 hours, backed by our 30-day money-back guarantee.
                            </p>
                            <motion.a
                                href="/onboarding"
                                className="relative inline-flex items-center justify-center gap-2.5 bg-gradient-to-r from-[#4F46E5] to-[#6366F1] text-white text-lg font-bold px-10 py-5 rounded-2xl shadow-2xl shadow-[#4F46E5]/30 overflow-hidden no-underline group"
                                whileHover={{ scale: 1.04, y: -2 }}
                                whileTap={{ scale: 0.97 }}
                            >
                                {/* Shimmer */}
                                <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                                <span className="relative z-10">Start Your Website →</span>
                            </motion.a>
                            <p className="text-sm text-white/30 mt-5">
                                🔒 30-day money-back guarantee · No lock-in contract
                            </p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
