"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";

const TESTIMONIALS = [
    {
        name: "Priya Sharma",
        role: "Owner, Bliss Salon",
        location: "Mumbai",
        initial: "PS",
        text: "SiteNest built our website in 2 days. Our bookings went up 40% in the first month. I didn't have to touch a single thing — they handled everything.",
        rating: 5,
    },
    {
        name: "Rajesh Kumar",
        role: "Manager, Spice Garden",
        location: "Bangalore",
        initial: "RK",
        text: "We tried Wix ourselves — it was frustrating. SiteNest did it all for us. The online menu and Google Maps integration brought in real walk-in traffic.",
        rating: 5,
    },
    {
        name: "Dr. Anita Patel",
        role: "Founder, Wellness First Clinic",
        location: "Pune",
        initial: "AP",
        text: "The lead capture forms alone paid for the subscription. We get 10+ patient inquiries per week through our SiteNest website. Worth every rupee.",
        rating: 5,
    },
];

export default function Testimonials() {
    const [active, setActive] = useState(0);
    const [paused, setPaused] = useState(false);
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: "-80px" });

    // Auto-advance carousel
    useEffect(() => {
        if (paused) return;
        const timer = setInterval(() => {
            setActive((prev) => (prev + 1) % TESTIMONIALS.length);
        }, 5000);
        return () => clearInterval(timer);
    }, [paused]);

    return (
        <section className="py-24 lg:py-32 relative overflow-hidden" ref={ref}>
            <div className="max-w-6xl mx-auto px-4 sm:px-6">
                {/* Section header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <span className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#10B981] bg-[#10B981]/8 border border-[#10B981]/10 px-4 py-2 rounded-full mb-5">
                        Customer Stories
                    </span>
                    <h2 className="text-3xl lg:text-[2.75rem] font-extrabold text-gray-900 leading-tight mb-4">
                        Trusted by Local Business Owners
                    </h2>
                </motion.div>

                {/* Testimonial carousel */}
                <div
                    className="max-w-3xl mx-auto"
                    onMouseEnter={() => setPaused(true)}
                    onMouseLeave={() => setPaused(false)}
                >
                    <div className="relative min-h-[280px]">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={active}
                                initial={{ opacity: 0, y: 20, scale: 0.98 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: -20, scale: 0.98 }}
                                transition={{ duration: 0.4 }}
                                className="bg-white rounded-3xl border border-gray-200/60 shadow-xl shadow-gray-200/30 p-8 md:p-10"
                            >
                                {/* Quote icon */}
                                <svg className="w-10 h-10 text-[#4F46E5]/10 mb-4" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H14.017zM0 21v-7.391C0 7.905 3.748 4.039 9 3l.996 2.151C7.563 6.068 6 8.789 6 11h4v10H0z" />
                                </svg>

                                {/* Stars */}
                                <div className="flex gap-1 mb-4">
                                    {[...Array(TESTIMONIALS[active].rating)].map((_, j) => (
                                        <span key={j} className="text-amber-400">★</span>
                                    ))}
                                </div>

                                <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-8 font-medium italic">
                                    &ldquo;{TESTIMONIALS[active].text}&rdquo;
                                </p>

                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#4F46E5]/20 to-[#06B6D4]/20 flex items-center justify-center text-sm font-bold text-[#4F46E5]">
                                        {TESTIMONIALS[active].initial}
                                    </div>
                                    <div>
                                        <div className="text-base font-semibold text-gray-900">{TESTIMONIALS[active].name}</div>
                                        <div className="text-sm text-gray-400">{TESTIMONIALS[active].role} · {TESTIMONIALS[active].location}</div>
                                    </div>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    {/* Navigation dots */}
                    <div className="flex justify-center gap-2.5 mt-8">
                        {TESTIMONIALS.map((_, i) => (
                            <button
                                key={i}
                                onClick={() => setActive(i)}
                                className={`rounded-full transition-all cursor-pointer ${i === active
                                        ? "w-8 h-2.5 bg-[#4F46E5]"
                                        : "w-2.5 h-2.5 bg-gray-200 hover:bg-gray-300"
                                    }`}
                                aria-label={`View testimonial ${i + 1}`}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
