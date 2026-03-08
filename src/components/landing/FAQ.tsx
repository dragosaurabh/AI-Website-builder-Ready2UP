"use client";

import React, { useState, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";

const FAQS = [
    { q: "How is SiteNest different from Wix?", a: "We build, launch, and manage your website. With DIY builders like Wix, you do everything yourself. SiteNest includes professional design, hosting, updates, and human support — all for a flat fee." },
    { q: "How long does it take to go live?", a: "Most websites launch within 48 hours of receiving your business details and assets. Complex projects may take 3-5 business days." },
    { q: "Do I need any technical knowledge?", a: "Not at all. Tell us about your business, share your logo and photos, and we do the rest. No coding, no design skills needed." },
    { q: "Is the domain included?", a: "Growth and Pro plans include a domain for 1 year. Starter plan customers can connect their existing domain or purchase one separately — we help with DNS setup." },
    { q: "What if I want changes after launch?", a: "Starter includes basic updates. Growth and Pro plans include monthly content and SEO tweaks. Larger design changes are available as add-ons." },
    { q: "Is hosting included?", a: "Yes. All plans include fast, secure hosting with 99.9% uptime, SSL certificates, and monthly security updates." },
    { q: "Can I cancel anytime?", a: "Cancel within 30 days for a full refund. After that, cancel with 30-day notice — no lock-in contracts, ever." },
];

export default function FAQ() {
    const [open, setOpen] = useState<number | null>(null);
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: "-80px" });

    return (
        <section className="py-24 lg:py-32 bg-[#FAFBFF]" id="faq">
            <div className="max-w-3xl mx-auto px-4 sm:px-6" ref={ref}>
                {/* Section header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-14"
                >
                    <span className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#4F46E5] bg-[#4F46E5]/8 border border-[#4F46E5]/10 px-4 py-2 rounded-full mb-5">
                        FAQ
                    </span>
                    <h2 className="text-3xl lg:text-[2.75rem] font-extrabold text-gray-900 leading-tight mb-4">
                        Frequently Asked Questions
                    </h2>
                </motion.div>

                {/* Accordion */}
                <div className="flex flex-col gap-3">
                    {FAQS.map((faq, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            animate={inView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.4, delay: i * 0.05 }}
                        >
                            <div className={`bg-white border rounded-2xl overflow-hidden transition-all duration-300 ${open === i
                                    ? "border-[#4F46E5]/20 shadow-lg shadow-[#4F46E5]/[0.04]"
                                    : "border-gray-200/60 hover:border-gray-300"
                                }`}>
                                <button
                                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 transition cursor-pointer"
                                    onClick={() => setOpen(open === i ? null : i)}
                                    aria-expanded={open === i}
                                    aria-controls={`faq-answer-${i}`}
                                >
                                    <span className={`text-[15px] font-semibold transition-colors ${open === i ? "text-[#4F46E5]" : "text-gray-900"}`}>
                                        {faq.q}
                                    </span>
                                    <motion.div
                                        className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 transition-colors ${open === i ? "bg-[#4F46E5]/10" : "bg-gray-100"
                                            }`}
                                        animate={{ rotate: open === i ? 180 : 0 }}
                                        transition={{ duration: 0.2 }}
                                    >
                                        <svg
                                            className={`w-3.5 h-3.5 transition-colors ${open === i ? "text-[#4F46E5]" : "text-gray-400"}`}
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            stroke="currentColor"
                                            strokeWidth={2.5}
                                        >
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                                        </svg>
                                    </motion.div>
                                </button>
                                <AnimatePresence>
                                    {open === i && (
                                        <motion.div
                                            id={`faq-answer-${i}`}
                                            role="region"
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: "auto", opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.3, ease: "easeOut" }}
                                            className="overflow-hidden"
                                        >
                                            <div className="px-6 pb-5">
                                                <p className="text-[15px] text-gray-500 leading-relaxed">{faq.a}</p>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
