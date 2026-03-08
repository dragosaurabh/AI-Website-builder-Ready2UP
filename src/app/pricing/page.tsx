"use client";

import React, { useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

/* ─── Plan Data ─── */
const PLANS = [
    {
        name: "Starter",
        price: { yearly: 5500, monthly: 550 },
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

const FAQS = [
    { q: "Is there a setup fee?", a: "Starter plan has a one-time ₹2,500 setup fee which is waived when you prepay annually. Growth and Pro plans have no setup fee." },
    { q: "Can I upgrade later?", a: "Yes. You can upgrade your plan at any time. We'll pro-rate the difference." },
    { q: "What's included in \"monthly content tweak\"?", a: "Growth and Pro customers can request one round of text/image changes per month — updating menu items, adding a team member photo, adjusting copy, etc." },
    { q: "What payment methods do you accept?", a: "We accept UPI, cards, net banking, and PayTM via Razorpay. Annual plans also support wire transfer." },
];

function fmt(n: number) {
    return new Intl.NumberFormat("en-IN").format(n);
}

export default function PricingPage() {
    const [yearly, setYearly] = useState(true);
    const [openFaq, setOpenFaq] = useState<number | null>(null);
    const ref = React.useRef(null);
    const inView = useInView(ref, { once: true, margin: "-60px" });

    const cardVariants = {
        hidden: { opacity: 0, y: 50 },
        show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" as const } },
    };

    return (
        <>
            <Header />
            <main className="pt-24">
                {/* Header */}
                <section className="text-center pb-12 px-4" ref={ref}>
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5 }}>
                        <span className="inline-block text-sm font-semibold text-primary bg-primary/10 px-4 py-1.5 rounded-full mb-4">Pricing</span>
                        <h1 className="text-4xl lg:text-5xl font-extrabold text-gray-900 mb-4">Simple, transparent pricing</h1>
                        <p className="text-lg text-gray-500 max-w-lg mx-auto">No hidden fees. We build, host, and manage your website — all included.</p>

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
                                Yearly <span className="text-xs font-semibold text-accent bg-accent/10 px-2 py-0.5 rounded-full ml-1">Save 10%</span>
                            </span>
                        </div>
                    </motion.div>
                </section>

                {/* Cards */}
                <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-16">
                    <motion.div
                        className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-0 items-stretch"
                        initial="hidden"
                        animate={inView ? "show" : "hidden"}
                        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12 } } }}
                    >
                        {PLANS.map((plan, i) => {
                            const isRec = plan.badge === "Recommended";
                            const price = yearly ? plan.price.yearly : plan.price.monthly;
                            const alt = yearly ? plan.price.monthly : plan.price.yearly;

                            return (
                                <motion.div
                                    key={plan.name}
                                    variants={cardVariants}
                                    className={`relative flex flex-col rounded-3xl border transition-all duration-300 ${isRec ? "bg-white border-primary/30 shadow-2xl shadow-primary/10 lg:scale-[1.04] lg:z-10 ring-1 ring-primary/20" : "bg-white border-gray-200 hover:border-gray-300 hover:shadow-lg"} ${i === 0 ? "lg:rounded-r-none lg:border-r-0" : ""} ${i === 2 ? "lg:rounded-l-none lg:border-l-0" : ""}`}
                                    whileHover={!isRec ? { y: -6, transition: { duration: 0.2 } } : {}}
                                    tabIndex={0}
                                    role="region"
                                    aria-label={`${plan.name}: ₹${fmt(price)} per ${yearly ? "year" : "month"}. ${plan.features.join(", ")}`}
                                >
                                    {isRec && <div className="absolute -inset-px rounded-3xl bg-gradient-to-b from-primary/20 via-transparent to-primary/10 -z-10 blur-sm" />}

                                    <div className="p-8 flex flex-col flex-1">
                                        {plan.badge && <span className="self-start text-xs font-bold text-white bg-primary px-3 py-1 rounded-full mb-4 uppercase tracking-wide">{plan.badge}</span>}
                                        <h3 className="text-xl font-bold text-gray-900 mb-1">{plan.name}</h3>
                                        <p className="text-sm text-gray-500 mb-6">{plan.tagline}</p>

                                        <div className="mb-6">
                                            <div className="flex items-baseline gap-1">
                                                <span className="text-4xl lg:text-5xl font-extrabold text-gray-900 tabular-nums tracking-tight">₹{fmt(price)}</span>
                                                <span className="text-sm text-gray-400 font-medium">/{yearly ? "yr" : "mo"}</span>
                                            </div>
                                            <p className="text-xs text-gray-400 mt-1">{yearly ? `or ₹${fmt(alt)}/mo billed annually` : `or ₹${fmt(alt)}/yr (save 10%)`}</p>
                                        </div>

                                        {plan.setupFee && <div className="bg-amber-50 border border-amber-200 text-amber-800 text-xs font-medium px-3 py-2 rounded-xl mb-6">{plan.setupFee}</div>}

                                        <ul className="flex-1 space-y-3 mb-8">
                                            {plan.features.map((f) => (
                                                <li key={f} className="flex items-start gap-2.5 text-sm text-gray-600">
                                                    <svg className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                                                    {f}
                                                </li>
                                            ))}
                                            {plan.note && <li className="flex items-start gap-2.5 text-sm text-gray-400 italic"><span className="w-4 text-center flex-shrink-0">•</span>{plan.note}</li>}
                                        </ul>

                                        <motion.a href="/onboarding" className={`block text-center py-3.5 px-6 rounded-2xl text-sm font-semibold transition-all no-underline ${isRec ? "bg-primary text-white shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30" : "border-2 border-gray-200 text-gray-700 hover:border-primary hover:text-primary hover:bg-primary/5"}`} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                                            {plan.cta}
                                        </motion.a>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </motion.div>

                    {/* Trust */}
                    <div className="flex flex-wrap justify-center gap-6 mt-10 text-sm text-gray-400">
                        <span>🚀 Launch in 48 hours</span><span>•</span><span>🟢 99.9% uptime</span><span>•</span><span>🏘️ 500+ local sites</span><span>•</span><span>🔒 30-day money-back guarantee</span>
                    </div>
                </section>

                {/* Comparison */}
                <section className="max-w-3xl mx-auto px-4 sm:px-6 pb-16">
                    <h2 className="text-2xl font-bold text-gray-900 text-center mb-8">Plan Comparison</h2>
                    <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
                        <table className="w-full text-left">
                            <thead><tr className="bg-gray-50 border-b border-gray-200"><th className="px-6 py-3 text-xs font-semibold text-gray-400 uppercase">Feature</th><th className="px-4 py-3 text-xs font-semibold text-gray-400 uppercase text-center">Starter</th><th className="px-4 py-3 text-xs font-semibold text-primary uppercase text-center">Growth</th><th className="px-4 py-3 text-xs font-semibold text-gray-400 uppercase text-center">Pro</th></tr></thead>
                            <tbody>
                                {COMPARISON.map((r) => (
                                    <tr key={r.feature} className="border-b border-gray-100">
                                        <td className="px-6 py-3 text-sm text-gray-700">{r.feature}</td>
                                        {[r.starter, r.growth, r.pro].map((v, j) => (
                                            <td key={j} className="px-4 py-3 text-center">{v ? <span className="text-accent">✓</span> : <span className="text-gray-300">—</span>}</td>
                                        ))}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>

                {/* FAQ */}
                <section className="max-w-3xl mx-auto px-4 sm:px-6 pb-24">
                    <h2 className="text-2xl font-bold text-gray-900 text-center mb-8">Pricing FAQ</h2>
                    <div className="flex flex-col gap-3">
                        {FAQS.map((f, i) => (
                            <div key={i} className="bg-white border border-gray-200 rounded-2xl overflow-hidden">
                                <button
                                    className="w-full px-6 py-5 text-left flex items-center justify-between hover:bg-gray-50 transition"
                                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                                    aria-expanded={openFaq === i}
                                >
                                    <span className="text-sm font-semibold text-gray-900">{f.q}</span>
                                    <motion.svg className="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} animate={{ rotate: openFaq === i ? 180 : 0 }}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                                    </motion.svg>
                                </button>
                                <AnimatePresence>
                                    {openFaq === i && (
                                        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }} className="overflow-hidden">
                                            <div className="px-6 pb-5"><p className="text-sm text-gray-500 leading-relaxed">{f.a}</p></div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        ))}
                    </div>
                </section>

                {/* CTA */}
                <section className="max-w-4xl mx-auto px-4 sm:px-6 pb-24">
                    <div className="bg-gradient-to-br from-primary via-primary-700 to-primary-900 rounded-3xl px-8 py-14 lg:px-16 text-center">
                        <h2 className="text-3xl font-extrabold text-white mb-4">Not sure which plan is right?</h2>
                        <p className="text-white/70 mb-6">Get a free 5-minute audit of your current website or online presence.</p>
                        <motion.a href="/onboarding" className="inline-flex items-center gap-2 bg-white text-primary font-bold px-8 py-3.5 rounded-2xl shadow-lg no-underline" whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
                            Get Free Audit →
                        </motion.a>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
