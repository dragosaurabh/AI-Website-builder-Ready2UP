"use client";

import React, { useState } from "react";
import { motion, useInView } from "framer-motion";

/* ─── Data ─── */
const PLANS = [
    {
        name: "Starter",
        price: { yearly: 5500, monthly: 550 },
        period: "year",
        tagline: "Perfect for getting online fast.",
        badge: null,
        cta: "Start with Starter",
        ctaStyle: "outline" as const,
        features: [
            "1 professionally built website",
            "Up to 5 pages",
            "Mobile-optimized template",
            "Hosting (multisite) + SSL",
            "Contact form + Google Maps",
            "Basic SEO setup",
            "Monthly security updates",
            "Email support",
        ],
        note: "Domain not included",
        setupFee: "Setup ₹2,500 — waived with annual prepay",
    },
    {
        name: "Growth",
        price: { yearly: 12000, monthly: 1200 },
        period: "year",
        tagline: "Everything you need to grow.",
        badge: "Recommended",
        cta: "Start with Growth",
        ctaStyle: "filled" as const,
        features: [
            "Everything in Starter",
            "Domain included for 1 year",
            "Booking system",
            "WhatsApp chat integration",
            "Payment gateway (Razorpay)",
            "Analytics dashboard",
            "Up to 10 pages",
            "Monthly content tweak",
            "Priority support",
        ],
        note: null,
        setupFee: null,
    },
    {
        name: "Pro",
        price: { yearly: 30000, monthly: 3000 },
        period: "year",
        tagline: "The full package for serious businesses.",
        badge: null,
        cta: "Start with Pro",
        ctaStyle: "outline" as const,
        features: [
            "Everything in Growth",
            "Unlimited pages",
            "Advanced SEO + Schema markup",
            "CRM integration",
            "Marketing automation",
            "Custom landing pages",
            "Dedicated account manager",
            "Priority phone support",
        ],
        note: null,
        setupFee: null,
    },
];

const COMPARISON = [
    { feature: "Website built by experts", starter: true, growth: true, pro: true },
    { feature: "Hosting + SSL included", starter: true, growth: true, pro: true },
    { feature: "Domain included", starter: false, growth: true, pro: true },
    { feature: "Booking system", starter: false, growth: true, pro: true },
    { feature: "WhatsApp integration", starter: false, growth: true, pro: true },
    { feature: "Payment gateway", starter: false, growth: true, pro: true },
    { feature: "Monthly content tweaks", starter: false, growth: true, pro: true },
    { feature: "CRM + automation", starter: false, growth: false, pro: true },
    { feature: "Dedicated manager", starter: false, growth: false, pro: true },
];

/* ─── Helpers ─── */
function formatPrice(n: number) {
    return new Intl.NumberFormat("en-IN").format(n);
}

/* ─── Component ─── */
export default function Pricing() {
    const [yearly, setYearly] = useState(true);
    const [showComparison, setShowComparison] = useState(false);
    const ref = React.useRef(null);
    const inView = useInView(ref, { once: true, margin: "-80px" });

    const containerVariants = {
        hidden: {},
        show: { transition: { staggerChildren: 0.12 } },
    };
    const cardVariants = {
        hidden: { opacity: 0, y: 50 },
        show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" as const } },
    };

    return (
        <section id="pricing" className="relative py-24 lg:py-32 overflow-hidden" ref={ref}>
            {/* Background glow */}
            <div className="absolute inset-0 -z-10">
                <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px]" />
                <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-secondary/5 rounded-full blur-[100px]" />
            </div>

            <div className="max-w-6xl mx-auto px-4 sm:px-6">
                {/* Header */}
                <motion.div
                    className="text-center mb-12"
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5 }}
                >
                    <span className="inline-block text-sm font-semibold text-primary bg-primary/10 px-4 py-1.5 rounded-full mb-4">
                        Simple, Transparent Pricing
                    </span>
                    <h2 className="text-4xl lg:text-5xl font-extrabold text-gray-900 mb-4">
                        One plan. Everything handled.
                    </h2>
                    <p className="text-lg text-gray-500 max-w-xl mx-auto">
                        No hidden fees, no technical work. We build, host, and manage your website.
                    </p>

                    {/* Toggle */}
                    <div className="flex items-center justify-center gap-4 mt-8">
                        <span className={`text-sm font-medium ${!yearly ? "text-gray-900" : "text-gray-400"}`}>Monthly</span>
                        <button
                            onClick={() => setYearly(!yearly)}
                            className="relative w-14 h-7 rounded-full transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-primary/40"
                            style={{ backgroundColor: yearly ? "#4F46E5" : "#d1d5db" }}
                            aria-label={`Switch to ${yearly ? "monthly" : "yearly"} billing`}
                        >
                            <motion.span
                                className="absolute top-0.5 w-6 h-6 bg-white rounded-full shadow-md"
                                animate={{ left: yearly ? "calc(100% - 26px)" : "2px" }}
                                transition={{ type: "spring", stiffness: 500, damping: 30 }}
                            />
                        </button>
                        <span className={`text-sm font-medium ${yearly ? "text-gray-900" : "text-gray-400"}`}>
                            Yearly
                            <span className="ml-1.5 text-xs font-semibold text-accent bg-accent/10 px-2 py-0.5 rounded-full">
                                Save 10%
                            </span>
                        </span>
                    </div>
                </motion.div>

                {/* Cards */}
                <motion.div
                    className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-0 items-stretch"
                    variants={containerVariants}
                    initial="hidden"
                    animate={inView ? "show" : "hidden"}
                >
                    {PLANS.map((plan, i) => {
                        const isRecommended = plan.badge === "Recommended";
                        const price = yearly ? plan.price.yearly : plan.price.monthly;
                        const altPrice = yearly ? plan.price.monthly : plan.price.yearly;
                        const altLabel = yearly ? "month" : "year";

                        return (
                            <motion.div
                                key={plan.name}
                                variants={cardVariants}
                                className={`relative flex flex-col rounded-3xl border transition-all duration-300 ${isRecommended
                                    ? "bg-white border-primary/30 shadow-2xl shadow-primary/10 lg:scale-[1.04] lg:z-10 ring-1 ring-primary/20"
                                    : "bg-white border-gray-200 hover:border-gray-300 hover:shadow-lg"
                                    } ${i === 0 ? "lg:rounded-r-none lg:border-r-0" : ""} ${i === 2 ? "lg:rounded-l-none lg:border-l-0" : ""}`}
                                whileHover={!isRecommended ? { y: -6, transition: { duration: 0.2 } } : {}}
                                tabIndex={0}
                                role="region"
                                aria-label={`${plan.name} plan: ₹${formatPrice(price)} per ${yearly ? "year" : "month"}. ${plan.tagline} Includes: ${plan.features.join(", ")}`}
                            >
                                {/* Recommended glow */}
                                {isRecommended && (
                                    <div className="absolute -inset-px rounded-3xl bg-gradient-to-b from-primary/20 via-transparent to-primary/10 -z-10 blur-sm" />
                                )}

                                <div className="p-8 flex flex-col flex-1">
                                    {/* Badge */}
                                    {plan.badge && (
                                        <span className="self-start text-xs font-bold text-white bg-primary px-3 py-1 rounded-full mb-4 uppercase tracking-wide">
                                            {plan.badge}
                                        </span>
                                    )}

                                    {/* Name & tagline */}
                                    <h3 className="text-xl font-bold text-gray-900 mb-1">{plan.name}</h3>
                                    <p className="text-sm text-gray-500 mb-6">{plan.tagline}</p>

                                    {/* Price */}
                                    <div className="mb-6">
                                        <div className="flex items-baseline gap-1">
                                            <span className="text-4xl lg:text-5xl font-extrabold text-gray-900 tabular-nums tracking-tight">
                                                ₹{formatPrice(price)}
                                            </span>
                                            <span className="text-sm text-gray-400 font-medium">
                                                /{yearly ? "yr" : "mo"}
                                            </span>
                                        </div>
                                        <p className="text-xs text-gray-400 mt-1">
                                            {yearly
                                                ? `or ₹${formatPrice(altPrice)}/month billed annually`
                                                : `or ₹${formatPrice(altPrice)}/year (save 10%)`}
                                        </p>
                                    </div>

                                    {/* Setup fee badge */}
                                    {plan.setupFee && (
                                        <div className="bg-amber-50 border border-amber-200 text-amber-800 text-xs font-medium px-3 py-2 rounded-xl mb-6">
                                            {plan.setupFee}
                                        </div>
                                    )}

                                    {/* Features */}
                                    <ul className="flex-1 space-y-3 mb-8">
                                        {plan.features.map((f) => (
                                            <li key={f} className="flex items-start gap-2.5 text-sm text-gray-600">
                                                <svg className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                                </svg>
                                                {f}
                                            </li>
                                        ))}
                                        {plan.note && (
                                            <li className="flex items-start gap-2.5 text-sm text-gray-400 italic">
                                                <span className="w-4 text-center flex-shrink-0">•</span>
                                                {plan.note}
                                            </li>
                                        )}
                                    </ul>

                                    {/* CTA */}
                                    <motion.a
                                        href="/onboarding"
                                        className={`block text-center py-3.5 px-6 rounded-2xl text-sm font-semibold transition-all no-underline ${isRecommended
                                            ? "bg-primary text-white shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 hover:bg-primary-700"
                                            : "border-2 border-gray-200 text-gray-700 hover:border-primary hover:text-primary hover:bg-primary/5"
                                            }`}
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                    >
                                        {plan.cta}
                                    </motion.a>
                                </div>
                            </motion.div>
                        );
                    })}
                </motion.div>

                {/* Trust line */}
                <motion.div
                    className="flex flex-wrap justify-center gap-6 mt-10 text-sm text-gray-400"
                    initial={{ opacity: 0 }}
                    animate={inView ? { opacity: 1 } : {}}
                    transition={{ delay: 0.6 }}
                >
                    <span>🚀 Launch in 48 hours</span>
                    <span>•</span>
                    <span>🟢 99.9% uptime</span>
                    <span>•</span>
                    <span>🏘️ 500+ local sites</span>
                    <span>•</span>
                    <span>🔒 30-day money-back guarantee</span>
                </motion.div>

                {/* Comparison toggle */}
                <div className="text-center mt-12">
                    <button
                        onClick={() => setShowComparison(!showComparison)}
                        className="text-sm font-semibold text-primary hover:text-primary-700 transition inline-flex items-center gap-1.5"
                    >
                        {showComparison ? "Hide" : "Show"} plan comparison
                        <motion.svg
                            className="w-4 h-4"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2}
                            animate={{ rotate: showComparison ? 180 : 0 }}
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                        </motion.svg>
                    </button>
                </div>

                {/* Comparison table */}
                <motion.div
                    initial={false}
                    animate={{
                        height: showComparison ? "auto" : 0,
                        opacity: showComparison ? 1 : 0,
                    }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                    className="overflow-hidden"
                >
                    <div className="max-w-3xl mx-auto mt-8 bg-white border border-gray-200 rounded-2xl overflow-hidden">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="bg-gray-50 border-b border-gray-200">
                                    <th className="px-6 py-3 text-xs font-semibold text-gray-400 uppercase">Feature</th>
                                    <th className="px-4 py-3 text-xs font-semibold text-gray-400 uppercase text-center">Starter</th>
                                    <th className="px-4 py-3 text-xs font-semibold text-primary uppercase text-center">Growth</th>
                                    <th className="px-4 py-3 text-xs font-semibold text-gray-400 uppercase text-center">Pro</th>
                                </tr>
                            </thead>
                            <tbody>
                                {COMPARISON.map((row) => (
                                    <tr key={row.feature} className="border-b border-gray-100">
                                        <td className="px-6 py-3 text-sm text-gray-700">{row.feature}</td>
                                        {[row.starter, row.growth, row.pro].map((v, j) => (
                                            <td key={j} className="px-4 py-3 text-center">
                                                {v ? (
                                                    <span className="text-accent text-base">✓</span>
                                                ) : (
                                                    <span className="text-gray-300 text-base">—</span>
                                                )}
                                            </td>
                                        ))}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
