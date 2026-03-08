"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, useInView, AnimatePresence, useScroll, useTransform } from "framer-motion";

/* ─── Animation configs ─── */
const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12, delayChildren: 0.3 } },
};
const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" as const } },
};

/* ─── Trust stats ─── */
const TRUST_STATS = [
    { value: "500+", label: "Websites Launched", icon: "🚀" },
    { value: "48hr", label: "Average Launch", icon: "⚡" },
    { value: "99.9%", label: "Uptime Guaranteed", icon: "🟢" },
];

/* ─── Floating particles (CSS-only, lightweight) ─── */
function Particles() {
    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
            {[...Array(20)].map((_, i) => (
                <div
                    key={i}
                    className="absolute rounded-full animate-float"
                    style={{
                        width: `${2 + (i % 5) * 1.5}px`,
                        height: `${2 + (i % 5) * 1.5}px`,
                        left: `${5 + (i * 4.8) % 90}%`,
                        top: `${5 + (i * 7.3) % 85}%`,
                        background:
                            i % 4 === 0
                                ? "#4F46E5"
                                : i % 4 === 1
                                    ? "#06B6D4"
                                    : i % 4 === 2
                                        ? "#10B981"
                                        : "#818CF8",
                        opacity: 0.15 + (i % 3) * 0.1,
                        animationDelay: `${i * 1.2}s`,
                        animationDuration: `${8 + (i % 4) * 3}s`,
                    }}
                />
            ))}
        </div>
    );
}

/* ─── Gradient glow orbs ─── */
function GradientOrbs() {
    return (
        <div className="absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
            {/* Top-left indigo */}
            <div className="absolute -top-[30%] -left-[15%] w-[700px] h-[700px] bg-[#4F46E5]/[0.08] rounded-full blur-[150px] animate-drift-slow" />
            {/* Bottom-right cyan */}
            <div className="absolute -bottom-[20%] -right-[10%] w-[600px] h-[600px] bg-[#06B6D4]/[0.06] rounded-full blur-[120px] animate-drift-reverse" />
            {/* Center mint */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#10B981]/[0.04] rounded-full blur-[100px] animate-pulse-slow" />
            {/* Grid overlay */}
            <div
                className="absolute inset-0 opacity-[0.03]"
                style={{
                    backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
                    backgroundSize: "60px 60px",
                }}
            />
        </div>
    );
}

/* ─── Transformation Animation (Old → SiteNest → New) ─── */
function TransformationAnimation() {
    const [phase, setPhase] = useState(0); // 0=old, 1=processing, 2=new
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const durations = [3000, 2000, 3000];
        const timer = setTimeout(() => {
            setPhase((prev) => (prev + 1) % 3);
        }, durations[phase]);
        return () => clearTimeout(timer);
    }, [phase]);

    return (
        <div ref={containerRef} className="relative w-full max-w-[520px] mx-auto">
            {/* Ambient glow behind the card */}
            <div className="absolute -inset-8 bg-gradient-to-br from-[#4F46E5]/20 via-[#06B6D4]/10 to-[#10B981]/15 rounded-[40px] blur-3xl opacity-60 animate-pulse-slow" />

            <div className="relative">
                {/* Browser chrome frame */}
                <div className="bg-[#12121f]/90 backdrop-blur-xl rounded-2xl border border-white/[0.08] shadow-2xl shadow-black/40 overflow-hidden">
                    {/* Browser bar */}
                    <div className="flex items-center gap-2 px-4 py-3 border-b border-white/[0.06] bg-white/[0.02]">
                        <div className="flex gap-1.5">
                            <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
                            <span className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
                            <span className="w-3 h-3 rounded-full bg-[#28c840]" />
                        </div>
                        <div className="flex-1 mx-4">
                            <div className="bg-white/[0.06] rounded-lg px-3 py-1.5 text-[11px] text-white/40 font-mono flex items-center gap-2">
                                <svg className="w-3 h-3 text-white/30" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                                </svg>
                                <AnimatePresence mode="wait">
                                    <motion.span
                                        key={phase}
                                        initial={{ opacity: 0, y: 8 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -8 }}
                                        transition={{ duration: 0.3 }}
                                    >
                                        {phase === 0 && "old-website.com"}
                                        {phase === 1 && "sitenest.in/building..."}
                                        {phase === 2 && "yourbusiness.sitenest.in"}
                                    </motion.span>
                                </AnimatePresence>
                            </div>
                        </div>
                    </div>

                    {/* Content area */}
                    <div className="relative h-[320px] overflow-hidden">
                        <AnimatePresence mode="wait">
                            {/* Phase 0: Old broken website */}
                            {phase === 0 && (
                                <motion.div
                                    key="old"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0, scale: 0.95, filter: "blur(8px)" }}
                                    transition={{ duration: 0.5 }}
                                    className="absolute inset-0 p-6"
                                >
                                    {/* Ugly old website mockup */}
                                    <div className="space-y-4">
                                        {/* Broken header */}
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-2">
                                                <div className="w-8 h-8 rounded bg-red-500/30 border border-red-400/30 flex items-center justify-center text-[10px] text-red-300">⚠️</div>
                                                <div className="h-3 w-24 bg-white/10 rounded" />
                                            </div>
                                            <div className="flex gap-2">
                                                <div className="h-2 w-8 bg-white/5 rounded" />
                                                <div className="h-2 w-10 bg-white/5 rounded" />
                                            </div>
                                        </div>

                                        {/* Broken image placeholder */}
                                        <div className="h-28 bg-white/[0.03] rounded-lg border border-dashed border-white/10 flex flex-col items-center justify-center gap-2">
                                            <svg className="w-8 h-8 text-white/10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                            </svg>
                                            <span className="text-[10px] text-white/15">Image not found</span>
                                        </div>

                                        {/* Misaligned text */}
                                        <div className="space-y-2">
                                            <div className="h-3 w-3/4 bg-white/8 rounded" />
                                            <div className="h-2 w-full bg-white/5 rounded" />
                                            <div className="h-2 w-2/3 bg-white/5 rounded" />
                                        </div>

                                        {/* Ugly button */}
                                        <div className="flex gap-2 mt-2">
                                            <div className="h-8 w-24 bg-red-500/20 border border-red-400/20 rounded text-[9px] text-red-300/60 flex items-center justify-center">Click Here!</div>
                                            <div className="h-8 w-20 bg-yellow-500/10 border border-yellow-400/20 rounded text-[9px] text-yellow-300/40 flex items-center justify-center">Contact</div>
                                        </div>
                                    </div>

                                    {/* Status badge */}
                                    <div className="absolute bottom-4 right-4 flex items-center gap-1.5 bg-red-500/20 border border-red-400/20 rounded-full px-3 py-1">
                                        <span className="w-2 h-2 rounded-full bg-red-400 animate-pulse" />
                                        <span className="text-[10px] font-medium text-red-300">Outdated</span>
                                    </div>
                                </motion.div>
                            )}

                            {/* Phase 1: SiteNest system processing */}
                            {phase === 1 && (
                                <motion.div
                                    key="processing"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    transition={{ duration: 0.4 }}
                                    className="absolute inset-0 flex flex-col items-center justify-center"
                                >
                                    {/* Spinning rings */}
                                    <div className="relative w-24 h-24 mb-6">
                                        <motion.div
                                            className="absolute inset-0 rounded-full border-2 border-[#4F46E5]/30"
                                            animate={{ rotate: 360 }}
                                            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                                        />
                                        <motion.div
                                            className="absolute inset-2 rounded-full border-2 border-[#06B6D4]/30"
                                            animate={{ rotate: -360 }}
                                            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                                        />
                                        <motion.div
                                            className="absolute inset-4 rounded-full border-2 border-[#10B981]/30"
                                            animate={{ rotate: 360 }}
                                            transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
                                        />
                                        <div className="absolute inset-0 flex items-center justify-center">
                                            <span className="text-xl font-bold bg-gradient-to-r from-[#4F46E5] to-[#06B6D4] bg-clip-text text-transparent">
                                                S
                                            </span>
                                        </div>
                                    </div>

                                    {/* Progress items */}
                                    <div className="space-y-2 text-center">
                                        {["Analyzing business...", "Designing layout...", "Optimizing for mobile..."].map((text, i) => (
                                            <motion.div
                                                key={text}
                                                initial={{ opacity: 0, x: -20 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                transition={{ delay: i * 0.5 }}
                                                className="flex items-center gap-2 text-[12px] text-white/50"
                                            >
                                                <motion.div
                                                    initial={{ scale: 0 }}
                                                    animate={{ scale: 1 }}
                                                    transition={{ delay: i * 0.5 + 0.3 }}
                                                    className="w-4 h-4 rounded-full bg-[#10B981]/20 flex items-center justify-center"
                                                >
                                                    <svg className="w-2.5 h-2.5 text-[#10B981]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                                                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                                    </svg>
                                                </motion.div>
                                                {text}
                                            </motion.div>
                                        ))}
                                    </div>
                                </motion.div>
                            )}

                            {/* Phase 2: New modern website */}
                            {phase === 2 && (
                                <motion.div
                                    key="new"
                                    initial={{ opacity: 0, scale: 1.05 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0 }}
                                    transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
                                    className="absolute inset-0 p-5"
                                >
                                    {/* Beautiful modern website */}
                                    <div className="space-y-3">
                                        {/* Modern nav */}
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-2">
                                                <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#4F46E5] to-[#06B6D4] flex items-center justify-center">
                                                    <span className="text-[8px] font-bold text-white">YB</span>
                                                </div>
                                                <span className="text-[11px] font-semibold text-white/80">Your Business</span>
                                            </div>
                                            <div className="flex items-center gap-3">
                                                <span className="text-[9px] text-white/30 font-medium">Menu</span>
                                                <span className="text-[9px] text-white/30 font-medium">Services</span>
                                                <span className="text-[9px] text-white/30 font-medium">Contact</span>
                                                <span className="text-[9px] bg-[#4F46E5] text-white px-2 py-0.5 rounded-md font-medium">Book Now</span>
                                            </div>
                                        </div>

                                        {/* Hero image */}
                                        <div className="h-24 bg-gradient-to-br from-[#4F46E5]/20 via-[#06B6D4]/15 to-[#10B981]/10 rounded-xl flex items-center justify-center overflow-hidden relative">
                                            <div className="text-center">
                                                <div className="text-[14px] font-bold text-white/90 mb-1">Welcome to Your Business</div>
                                                <div className="text-[9px] text-white/50">Professional services for your neighborhood</div>
                                            </div>
                                            {/* Decorative circles */}
                                            <div className="absolute -right-4 -top-4 w-16 h-16 rounded-full bg-[#4F46E5]/10" />
                                            <div className="absolute -left-2 -bottom-2 w-10 h-10 rounded-full bg-[#06B6D4]/10" />
                                        </div>

                                        {/* Feature cards */}
                                        <div className="grid grid-cols-3 gap-2">
                                            {["Services", "Reviews", "Gallery"].map((label, i) => (
                                                <motion.div
                                                    key={label}
                                                    initial={{ opacity: 0, y: 10 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    transition={{ delay: 0.3 + i * 0.1 }}
                                                    className="bg-white/[0.04] border border-white/[0.06] rounded-lg p-2.5 text-center hover:bg-white/[0.06] transition"
                                                >
                                                    <div className="text-[14px] mb-1">{["🎯", "⭐", "📸"][i]}</div>
                                                    <div className="text-[9px] font-medium text-white/60">{label}</div>
                                                </motion.div>
                                            ))}
                                        </div>

                                        {/* CTA section */}
                                        <div className="flex gap-2">
                                            <div className="flex-1 h-9 bg-gradient-to-r from-[#4F46E5] to-[#6366F1] rounded-lg flex items-center justify-center">
                                                <span className="text-[10px] font-semibold text-white">Book Appointment</span>
                                            </div>
                                            <div className="flex-1 h-9 bg-white/[0.06] border border-white/[0.1] rounded-lg flex items-center justify-center">
                                                <span className="text-[10px] font-medium text-white/60">View Menu</span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Status badge */}
                                    <div className="absolute bottom-4 right-4 flex items-center gap-1.5 bg-[#10B981]/20 border border-[#10B981]/20 rounded-full px-3 py-1">
                                        <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
                                        <span className="text-[10px] font-medium text-[#10B981]">Live</span>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>

                {/* Phase label below card */}
                <div className="flex justify-center gap-3 mt-4">
                    {["Old Site", "SiteNest", "Your Site"].map((label, i) => (
                        <button
                            key={label}
                            onClick={() => setPhase(i)}
                            className={`flex items-center gap-1.5 text-[11px] font-medium px-3 py-1.5 rounded-full transition-all cursor-pointer border ${phase === i
                                ? "bg-white/10 text-white border-white/20"
                                : "text-white/30 border-transparent hover:text-white/50"
                                }`}
                        >
                            <span className={`w-1.5 h-1.5 rounded-full ${i === 0 ? "bg-red-400" : i === 1 ? "bg-[#4F46E5]" : "bg-[#10B981]"
                                } ${phase === i ? "animate-pulse" : "opacity-50"}`} />
                            {label}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
}

/* ─── Trust bar ─── */
function TrustBar() {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: "-50px" });

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.8 }}
            className="max-w-3xl mx-auto mt-20 px-4"
        >
            <div className="grid grid-cols-3 gap-4 md:gap-8 bg-white/[0.04] backdrop-blur-sm border border-white/[0.06] rounded-2xl p-6 md:p-8">
                {TRUST_STATS.map((stat, i) => (
                    <div key={stat.label} className={`text-center ${i < 2 ? "border-r border-white/[0.06]" : ""}`}>
                        <div className="text-lg md:text-xl mb-1">{stat.icon}</div>
                        <div className="text-xl md:text-2xl font-extrabold text-white tracking-tight">{stat.value}</div>
                        <div className="text-[11px] md:text-xs text-white/40 font-medium mt-1">{stat.label}</div>
                    </div>
                ))}
            </div>
        </motion.div>
    );
}

/* ═══════════════════════════════════════════
   HERO — Main Export
   ═══════════════════════════════════════════ */
export default function Hero({
    onAuditClick,
}: {
    variant?: string;
    headline?: string;
    onAuditClick?: () => void;
}) {
    const heroRef = useRef(null);
    const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
    const parallaxY = useTransform(scrollYProgress, [0, 1], [0, 150]);
    const opacityFade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

    return (
        <section
            ref={heroRef}
            id="main-content"
            className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-[#06060e]"
            aria-labelledby="hero-heading"
        >
            <GradientOrbs />
            <Particles />

            <motion.div style={{ y: parallaxY, opacity: opacityFade }} className="relative z-10 w-full pt-28 pb-12 lg:pb-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                        {/* Left — Copy */}
                        <motion.div variants={container} initial="hidden" animate="show" className="text-center lg:text-left">
                            {/* Badge */}
                            <motion.div variants={fadeUp} className="mb-8">
                                <span className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#4F46E5] bg-[#4F46E5]/10 border border-[#4F46E5]/20 px-4 py-2 rounded-full">
                                    <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
                                    Done-for-you websites
                                </span>
                            </motion.div>

                            {/* Headline */}
                            <motion.h1
                                id="hero-heading"
                                variants={fadeUp}
                                className="text-4xl sm:text-5xl lg:text-[3.5rem] xl:text-[4rem] font-extrabold text-white leading-[1.08] tracking-tight mb-6"
                            >
                                Launch Your Business
                                <br />
                                Website{" "}
                                <span className="bg-gradient-to-r from-[#4F46E5] via-[#818CF8] to-[#06B6D4] bg-clip-text text-transparent">
                                    Done For You
                                </span>
                                <br />
                                <span className="text-white/60">In 48 Hours.</span>
                            </motion.h1>

                            {/* Subheadline */}
                            <motion.p
                                variants={fadeUp}
                                className="text-lg text-white/40 leading-relaxed mb-10 max-w-lg mx-auto lg:mx-0"
                            >
                                We design, build, host and manage your website
                                so you can focus on your business.
                                <br className="hidden sm:block" />
                                Perfect for restaurants, salons, clinics and local services.
                            </motion.p>

                            {/* CTAs */}
                            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12">
                                <motion.a
                                    href="/onboarding"
                                    className="relative inline-flex items-center justify-center gap-2.5 bg-gradient-to-r from-[#4F46E5] to-[#6366F1] text-white text-base font-semibold px-8 py-4 rounded-2xl shadow-2xl shadow-[#4F46E5]/30 overflow-hidden no-underline group"
                                    whileHover={{ scale: 1.04, y: -2 }}
                                    whileTap={{ scale: 0.97 }}
                                >
                                    {/* Shimmer */}
                                    <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                                    <span className="relative z-10 flex items-center gap-2">
                                        Start Your Website
                                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                        </svg>
                                    </span>
                                </motion.a>
                                <motion.a
                                    href="/templates"
                                    className="inline-flex items-center justify-center gap-2 border border-white/[0.12] text-white/60 hover:text-white hover:border-white/25 hover:bg-white/[0.04] text-base font-semibold px-8 py-4 rounded-2xl transition-all no-underline"
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                >
                                    See Templates
                                </motion.a>
                            </motion.div>

                            {/* Trust chips */}
                            <motion.div variants={fadeUp} className="flex flex-wrap justify-center lg:justify-start gap-6">
                                {TRUST_STATS.map((t) => (
                                    <div key={t.label} className="flex items-center gap-2 text-sm text-white/30">
                                        <span>{t.icon}</span>
                                        <span className="font-semibold text-white/50">{t.value}</span>
                                        <span className="text-[12px]">{t.label.toLowerCase()}</span>
                                    </div>
                                ))}
                            </motion.div>
                        </motion.div>

                        {/* Right — Transformation Animation */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.92, y: 30 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            transition={{ duration: 1, delay: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
                        >
                            <TransformationAnimation />
                        </motion.div>
                    </div>
                </div>

                {/* Trust bar */}
                <TrustBar />
            </motion.div>

            {/* Bottom gradient fade to white */}
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent z-20" />
        </section>
    );
}
