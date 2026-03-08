"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

const ROWS = [
    { feature: "Who does the work?", wix: "You", webflow: "You", sitenest: "We do it all", highlight: true },
    { feature: "Launch time", wix: "Weeks", webflow: "Weeks", sitenest: "48 hours", highlight: true },
    { feature: "Design", wix: "DIY templates", webflow: "DIY + custom", sitenest: "Professionally designed", highlight: false },
    { feature: "Content writing", wix: "You write it", webflow: "You write it", sitenest: "We write it for you", highlight: false },
    { feature: "Hosting & SSL", wix: "Paid extra", webflow: "Paid extra", sitenest: "Included", highlight: false },
    { feature: "Updates & maintenance", wix: "You manage", webflow: "You manage", sitenest: "Monthly updates included", highlight: false },
    { feature: "Support", wix: "Chatbot", webflow: "Forums", sitenest: "Real humans, fast", highlight: true },
    { feature: "Annual cost", wix: "₹8K-15K + time", webflow: "₹10K-20K + time", sitenest: "From ₹5,500/yr", highlight: true },
];

export default function Comparison() {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: "-80px" });

    return (
        <section className="py-24 lg:py-32 bg-[#FAFBFF] relative overflow-hidden">
            <div className="max-w-5xl mx-auto px-4 sm:px-6" ref={ref}>
                {/* Section header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <span className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#06B6D4] bg-[#06B6D4]/8 border border-[#06B6D4]/10 px-4 py-2 rounded-full mb-5">
                        Compare
                    </span>
                    <h2 className="text-3xl lg:text-[2.75rem] font-extrabold text-gray-900 leading-tight mb-4">
                        DIY Builders vs SiteNest
                    </h2>
                    <p className="text-lg text-gray-500 max-w-xl mx-auto leading-relaxed">
                        Why spend hours figuring it out yourself when we can do it better, faster, and cheaper?
                    </p>
                </motion.div>

                {/* Comparison table */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    <div className="bg-white rounded-2xl border border-gray-200/60 overflow-hidden shadow-lg shadow-gray-200/30">
                        {/* Mobile scroll hint */}
                        <div className="overflow-x-auto">
                            <table className="w-full text-left min-w-[640px]">
                                <thead>
                                    <tr className="border-b border-gray-100">
                                        <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider w-[200px]">Feature</th>
                                        <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider text-center">Wix</th>
                                        <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider text-center">Webflow</th>
                                        <th className="px-6 py-4 text-center relative">
                                            <div className="absolute inset-0 bg-gradient-to-b from-[#4F46E5]/[0.04] to-transparent" />
                                            <span className="relative text-xs font-bold text-[#4F46E5] uppercase tracking-wider">SiteNest ✨</span>
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {ROWS.map((r, i) => (
                                        <tr key={r.feature} className={`border-b border-gray-50 ${i % 2 === 0 ? "" : "bg-gray-50/30"}`}>
                                            <td className="px-6 py-4 text-sm font-medium text-gray-700">{r.feature}</td>
                                            <td className="px-6 py-4 text-sm text-center text-gray-400">
                                                <span className="inline-flex items-center gap-1.5">
                                                    <span className="text-red-400 text-[10px]">✕</span>{r.wix}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-sm text-center text-gray-400">
                                                <span className="inline-flex items-center gap-1.5">
                                                    <span className="text-red-400 text-[10px]">✕</span>{r.webflow}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-sm text-center relative">
                                                <div className="absolute inset-0 bg-[#4F46E5]/[0.02]" />
                                                <span className={`relative inline-flex items-center gap-1.5 font-semibold ${r.highlight ? "text-[#4F46E5]" : "text-gray-900"}`}>
                                                    <span className="text-[#10B981] text-[10px]">✓</span>{r.sitenest}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
