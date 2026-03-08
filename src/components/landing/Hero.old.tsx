"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import ParallaxLayer from "@/components/motion/ParallaxLayer";

/* ─── Floating particles (pure CSS, GPU-accelerated) ─── */
function Particles() {
    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
            {[...Array(12)].map((_, i) => (
                <div
                    key={i}
                    className="absolute rounded-full opacity-20 animate-float"
                    style={{
                        width: `${4 + (i % 4) * 3}px`,
                        height: `${4 + (i % 4) * 3}px`,
                        left: `${8 + (i * 7.5) % 85}%`,
                        top: `${10 + (i * 13) % 75}%`,
                        background: i % 3 === 0 ? "#4F46E5" : i % 3 === 1 ? "#06B6D4" : "#10B981",
                        animationDelay: `${i * 0.8}s`,
                        animationDuration: `${6 + (i % 3) * 2}s`,
                    }}
                />
            ))}
        </div>
    );
}

/* ─── Animated gradient blobs ─── */
function GradientBackdrop() {
    return (
        <div className="absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
            {/* Background layer */}
            <div className="absolute -top-1/3 -left-1/4 w-[700px] h-[700px] bg-primary/[0.06] rounded-full blur-[120px] animate-drift-slow" />
            <div className="absolute -bottom-1/4 -right-1/3 w-[600px] h-[600px] bg-secondary/[0.06] rounded-full blur-[100px] animate-drift-reverse" />
            {/* Midground layer */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-accent/[0.04] rounded-full blur-[80px] animate-pulse-slow" />
        </div>
    );
}

/* ─── Trust metrics ─── */
const TRUST = [
    { value: "500+", label: "Websites Launched" },
    { value: "48hr", label: "Average Launch" },
    { value: "99.9%", label: "Uptime Guaranteed" },
];

/* ─── Stagger config ─── */
const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
};
const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

export default function Hero() {
    return (
        <section className="relative min-h-[90vh] flex flex-col items-center justify-center pt-24 pb-16 lg:pb-24 overflow-hidden">
            <GradientBackdrop />
            <Particles />

            <div className="max-w-6xl mx-auto px-4 sm:px-6 w-full">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                    {/* Left — Copy */}
                    <motion.div
                        variants={container}
                        initial="hidden"
                        animate="show"
                        className="text-center lg:text-left"
                    >
                        {/* Trust pill */}
                        <motion.div variants={fadeUp} className="mb-6">
                            <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary bg-primary/10 px-4 py-1.5 rounded-full">
                                <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                                Trusted by 500+ local businesses
                            </span>
                        </motion.div>

                        {/* Headline */}
                        <motion.h1
                            variants={fadeUp}
                            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-[1.1] mb-6"
                        >
                            Launch Your Business Website —{" "}
                            <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                                Done For You
                            </span>
                            , in 48 Hours.
                        </motion.h1>

                        {/* Subtext */}
                        <motion.p
                            variants={fadeUp}
                            className="text-lg text-gray-500 leading-relaxed mb-8 max-w-lg mx-auto lg:mx-0"
                        >
                            SiteNest builds and manages your website so you can run your business.
                            Templates for restaurants, salons, clinics and more. No technical work needed.
                        </motion.p>

                        {/* CTAs */}
                        <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-10">
                            <motion.a
                                href="/onboarding"
                                className="inline-flex items-center justify-center gap-2 bg-primary text-white text-base font-semibold px-8 py-4 rounded-2xl shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 hover:bg-primary-700 transition-all no-underline"
                                whileHover={{ scale: 1.03, y: -2 }}
                                whileTap={{ scale: 0.98 }}
                            >
                                Start Your Website
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                </svg>
                            </motion.a>
                            <motion.a
                                href="/templates"
                                className="inline-flex items-center justify-center gap-2 border-2 border-gray-200 text-gray-700 text-base font-semibold px-8 py-4 rounded-2xl hover:border-primary hover:text-primary hover:bg-primary/5 transition-all no-underline"
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                            >
                                See Templates
                            </motion.a>
                        </motion.div>

                        {/* Trust metrics */}
                        <motion.div variants={fadeUp} className="flex flex-wrap justify-center lg:justify-start gap-8">
                            {TRUST.map((t) => (
                                <div key={t.label} className="text-center lg:text-left">
                                    <div className="text-2xl font-extrabold text-gray-900">{t.value}</div>
                                    <div className="text-xs text-gray-400 font-medium">{t.label}</div>
                                </div>
                            ))}
                        </motion.div>
                    </motion.div>

                    {/* Right — Illustration with parallax */}
                    <ParallaxLayer speed={0.15} className="hidden lg:block">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
                            className="relative"
                        >
                            <div className="absolute -inset-4 bg-gradient-to-br from-primary/10 via-secondary/5 to-accent/10 rounded-3xl blur-2xl -z-10" />
                            <Image
                                src="/hero-illustration.png"
                                alt="Local businesses — restaurant, salon, and clinic — thriving online with SiteNest"
                                width={600}
                                height={400}
                                className="rounded-2xl shadow-2xl shadow-gray-200/50"
                                priority
                            />
                        </motion.div>
                    </ParallaxLayer>
                </div>
            </div>
        </section>
    );
}
