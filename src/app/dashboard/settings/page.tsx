"use client";

import React, { useState } from "react";

const TABS = ["Domain", "Billing", "Integrations", "Account"];

export default function SettingsPage() {
    const [activeTab, setActiveTab] = useState("Domain");

    return (
        <>
            <h2 className="text-2xl font-bold text-gray-900 mb-1">Settings</h2>
            <p className="text-sm text-gray-500 mb-8">Manage your domain, billing, integrations, and account.</p>

            <div className="flex gap-0 border-b-2 border-gray-200 mb-8">
                {TABS.map((tab) => (
                    <button
                        key={tab}
                        className={`px-6 py-3 text-sm font-medium transition -mb-[2px] ${activeTab === tab
                                ? "text-primary border-b-2 border-primary font-semibold"
                                : "text-gray-500 hover:text-gray-700"
                            }`}
                        onClick={() => setActiveTab(tab)}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            <div className="max-w-xl space-y-6">
                {activeTab === "Domain" && (
                    <>
                        <div className="bg-white border border-gray-200 rounded-2xl p-6">
                            <h3 className="text-base font-semibold text-gray-900 mb-1">Custom Domain</h3>
                            <p className="text-sm text-gray-500 mb-4">Connect your own domain name.</p>
                            <div className="flex gap-3">
                                <input defaultValue="mybusiness.com" className="flex-1 px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-100" />
                                <button className="bg-primary text-white text-sm font-semibold px-5 py-3 rounded-xl hover:bg-primary-700 transition">Verify</button>
                            </div>
                        </div>
                        <div className="bg-white border border-gray-200 rounded-2xl p-6">
                            <h3 className="text-base font-semibold text-gray-900 mb-1">SSL Certificate</h3>
                            <p className="text-sm text-gray-500 mb-4">Auto-managed — no action needed.</p>
                            <div className="flex items-center justify-between bg-gray-50 rounded-xl p-4">
                                <div>
                                    <h4 className="text-sm font-semibold text-gray-900">Auto-renew SSL</h4>
                                    <p className="text-xs text-gray-500">Automatically renew your SSL certificate.</p>
                                </div>
                                <div className="w-11 h-6 bg-primary rounded-full relative cursor-pointer">
                                    <span className="absolute right-0.5 top-0.5 w-5 h-5 bg-white rounded-full shadow-sm transition" />
                                </div>
                            </div>
                        </div>
                    </>
                )}

                {activeTab === "Billing" && (
                    <>
                        <div className="bg-white border border-gray-200 rounded-2xl p-6">
                            <h3 className="text-base font-semibold text-gray-900 mb-1">Current Plan</h3>
                            <p className="text-sm text-gray-500 mb-4">Growth — ₹12,000/year</p>
                            <button className="text-sm font-medium text-gray-600 border border-gray-200 px-4 py-2 rounded-xl hover:border-primary hover:text-primary transition">Change Plan</button>
                        </div>
                        <div className="bg-white border border-gray-200 rounded-2xl p-6">
                            <h3 className="text-base font-semibold text-gray-900 mb-1">Payment Method</h3>
                            <p className="text-sm text-gray-500 mb-4">Card ending in •••• 4242</p>
                            <button className="text-sm font-medium text-gray-500 hover:text-gray-700 transition">Update Card</button>
                        </div>
                    </>
                )}

                {activeTab === "Integrations" && (
                    <div className="space-y-4">
                        {[
                            { name: "Google Analytics", desc: "Track website visitors and behavior.", on: true },
                            { name: "WhatsApp Chat", desc: "Add a WhatsApp chat button.", on: true },
                            { name: "Facebook Pixel", desc: "Track conversions from Facebook ads.", on: false },
                        ].map((item) => (
                            <div key={item.name} className="bg-white border border-gray-200 rounded-2xl p-5 flex items-center justify-between">
                                <div>
                                    <h4 className="text-sm font-semibold text-gray-900">{item.name}</h4>
                                    <p className="text-xs text-gray-500">{item.desc}</p>
                                </div>
                                <div className={`w-11 h-6 rounded-full relative cursor-pointer ${item.on ? "bg-primary" : "bg-gray-300"}`}>
                                    <span className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow-sm transition ${item.on ? "right-0.5" : "left-0.5"}`} />
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {activeTab === "Account" && (
                    <>
                        <div className="bg-white border border-gray-200 rounded-2xl p-6">
                            <h3 className="text-base font-semibold text-gray-900 mb-1">Profile</h3>
                            <p className="text-sm text-gray-500 mb-4">Update your personal information.</p>
                            <div className="space-y-4 mb-5">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Full Name</label>
                                    <input defaultValue="John Doe" className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-100" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Email</label>
                                    <input defaultValue="john@example.com" className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-100" />
                                </div>
                            </div>
                            <button className="bg-primary text-white text-sm font-semibold px-5 py-2.5 rounded-xl hover:bg-primary-700 transition">Save Changes</button>
                        </div>
                        <div className="bg-white border border-gray-200 rounded-2xl p-6">
                            <h3 className="text-base font-semibold text-gray-900 mb-1">Password</h3>
                            <p className="text-sm text-gray-500 mb-4">Change your account password.</p>
                            <div className="space-y-4 mb-5">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Current Password</label>
                                    <input type="password" placeholder="••••••••" className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-100" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1.5">New Password</label>
                                    <input type="password" placeholder="••••••••" className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-100" />
                                </div>
                            </div>
                            <button className="bg-primary text-white text-sm font-semibold px-5 py-2.5 rounded-xl hover:bg-primary-700 transition">Update Password</button>
                        </div>
                    </>
                )}
            </div>
        </>
    );
}
