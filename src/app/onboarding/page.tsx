"use client";

import React, { useState } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const TEMPLATES = [
    "Restaurant", "Salon", "Gym", "Clinic", "Photographer",
    "Real Estate", "Lawyer", "Repair Service", "Coaching Institute", "Tutor",
];

const STEPS = [
    { title: "Tell Us About Your Business", fields: ["businessName", "ownerName", "phone", "address"] },
    { title: "Share Your Assets", fields: ["description", "template", "domain"] },
    { title: "Review & Submit", fields: [] },
];

export default function OnboardingPage() {
    const [step, setStep] = useState(0);
    const [submitted, setSubmitted] = useState(false);

    const [form, setForm] = useState({
        businessName: "",
        ownerName: "",
        phone: "",
        address: "",
        description: "",
        template: "",
        domain: "no",
        pages: ["Home", "About", "Contact"],
    });

    const update = (key: string, value: string) => setForm({ ...form, [key]: value });

    if (submitted) {
        return (
            <>
                <Header />
                <main className="min-h-[80vh] flex items-center justify-center bg-gradient-to-b from-primary-50 to-white px-6">
                    <div className="max-w-lg text-center animate-fade-up">
                        <div className="w-16 h-16 rounded-full bg-accent-50 flex items-center justify-center text-3xl mx-auto mb-6">✅</div>
                        <h1 className="text-3xl font-extrabold text-gray-900 mb-3">You&apos;re All Set!</h1>
                        <p className="text-gray-500 mb-2">Thanks — we&apos;ll review your details and create your preview site in 24 hours.</p>
                        <p className="text-sm text-gray-400 mb-8">Check your email for a confirmation message.</p>
                        <a href="/" className="inline-block bg-primary text-white font-semibold px-6 py-3 rounded-xl hover:bg-primary-700 transition no-underline">
                            Back to Home
                        </a>
                    </div>
                </main>
                <Footer />
            </>
        );
    }

    return (
        <>
            <Header />
            <main className="min-h-screen bg-gradient-to-b from-primary-50 to-white py-16">
                <div className="max-w-2xl mx-auto px-6">
                    {/* Progress */}
                    <div className="flex items-center justify-center gap-4 mb-12">
                        {STEPS.map((s, i) => (
                            <div key={i} className="flex items-center gap-3">
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${i <= step ? "bg-primary text-white" : "bg-gray-200 text-gray-500"
                                    }`}>
                                    {i < step ? "✓" : i + 1}
                                </div>
                                <span className={`text-sm font-medium hidden sm:block ${i <= step ? "text-gray-900" : "text-gray-400"}`}>
                                    {s.title}
                                </span>
                                {i < STEPS.length - 1 && <div className={`w-8 h-0.5 ${i < step ? "bg-primary" : "bg-gray-200"}`} />}
                            </div>
                        ))}
                    </div>

                    <div className="bg-white rounded-3xl border border-gray-200 shadow-card p-8 sm:p-10">
                        <h2 className="text-2xl font-extrabold text-gray-900 mb-2">{STEPS[step].title}</h2>
                        <p className="text-sm text-gray-500 mb-8">
                            {step === 0 && "We just need a few details to get started."}
                            {step === 1 && "Help us understand what you need — or let us handle it."}
                            {step === 2 && "Review your details and submit."}
                        </p>

                        {/* Step 1 */}
                        {step === 0 && (
                            <div className="grid gap-5">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Business Name *</label>
                                    <input value={form.businessName} onChange={(e) => update("businessName", e.target.value)} className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-100 transition" placeholder="e.g. Spice Garden Restaurant" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Your Name *</label>
                                    <input value={form.ownerName} onChange={(e) => update("ownerName", e.target.value)} className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-100 transition" placeholder="John Doe" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Phone Number *</label>
                                    <input value={form.phone} onChange={(e) => update("phone", e.target.value)} className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-100 transition" placeholder="+91 98765 43210" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Business Address</label>
                                    <input value={form.address} onChange={(e) => update("address", e.target.value)} className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-100 transition" placeholder="MG Road, Bangalore" />
                                </div>
                            </div>
                        )}

                        {/* Step 2 */}
                        {step === 1 && (
                            <div className="grid gap-5">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Short Business Description (50–150 chars)</label>
                                    <textarea value={form.description} onChange={(e) => update("description", e.target.value)} rows={3} className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-100 transition resize-none" placeholder="A cozy family restaurant serving authentic South Indian cuisine since 2010." />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Preferred Template</label>
                                    <select value={form.template} onChange={(e) => update("template", e.target.value)} className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-100 transition bg-white">
                                        <option value="">Select a template...</option>
                                        {TEMPLATES.map((t) => <option key={t} value={t}>{t}</option>)}
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Do you own a domain already?</label>
                                    <div className="flex gap-4">
                                        {["Yes", "No"].map((opt) => (
                                            <label key={opt} className={`flex items-center gap-2 px-4 py-3 border rounded-xl cursor-pointer transition text-sm ${form.domain === opt.toLowerCase() ? "border-primary bg-primary-50" : "border-gray-200"}`}>
                                                <input type="radio" name="domain" value={opt.toLowerCase()} checked={form.domain === opt.toLowerCase()} onChange={(e) => update("domain", e.target.value)} className="accent-primary" />
                                                {opt}
                                            </label>
                                        ))}
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Upload Images (optional)</label>
                                    <div className="w-full border-2 border-dashed border-gray-200 rounded-xl p-6 text-center hover:border-primary-200 transition cursor-pointer">
                                        <p className="text-sm text-gray-400">Click or drag to upload logo, photos, or menu images</p>
                                        <p className="text-xs text-gray-300 mt-1">Or we&apos;ll source stock images for you</p>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Step 3 */}
                        {step === 2 && (
                            <div className="space-y-4">
                                {[
                                    { label: "Business Name", value: form.businessName || "—" },
                                    { label: "Owner", value: form.ownerName || "—" },
                                    { label: "Phone", value: form.phone || "—" },
                                    { label: "Address", value: form.address || "—" },
                                    { label: "Description", value: form.description || "—" },
                                    { label: "Template", value: form.template || "—" },
                                    { label: "Owns Domain", value: form.domain === "yes" ? "Yes" : "No" },
                                ].map((item) => (
                                    <div key={item.label} className="flex items-start justify-between py-3 border-b border-gray-100">
                                        <span className="text-sm text-gray-500">{item.label}</span>
                                        <span className="text-sm font-medium text-gray-900 text-right max-w-[60%]">{item.value}</span>
                                    </div>
                                ))}
                            </div>
                        )}

                        {/* Navigation */}
                        <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-100">
                            {step > 0 ? (
                                <button onClick={() => setStep(step - 1)} className="text-sm font-medium text-gray-500 hover:text-gray-700 transition">
                                    ← Back
                                </button>
                            ) : <div />}
                            {step < STEPS.length - 1 ? (
                                <button onClick={() => setStep(step + 1)} className="bg-primary text-white font-semibold px-6 py-3 rounded-xl hover:bg-primary-700 transition shadow-sm">
                                    Continue →
                                </button>
                            ) : (
                                <button onClick={() => setSubmitted(true)} className="bg-accent text-white font-semibold px-6 py-3 rounded-xl hover:bg-accent-dark transition shadow-sm">
                                    Submit ✓
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}
