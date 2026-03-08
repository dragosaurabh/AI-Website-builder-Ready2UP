"use client";

import React, { useState } from "react";

const TICKETS = [
    { id: "#1234", title: "Website not loading after domain change", customer: "Priya Sharma", priority: "High", pColor: "bg-red-100 text-red-800", status: "Open", sColor: "bg-amber-100 text-amber-800", time: "2 hrs ago" },
    { id: "#1233", title: "Payment gateway returning errors", customer: "Rajesh Kumar", priority: "Urgent", pColor: "bg-red-200 text-red-900", status: "In Progress", sColor: "bg-blue-100 text-blue-800", time: "4 hrs ago" },
    { id: "#1232", title: "Need help adding a new page", customer: "Anita Patel", priority: "Low", pColor: "bg-gray-100 text-gray-700", status: "Open", sColor: "bg-amber-100 text-amber-800", time: "1 day ago" },
    { id: "#1231", title: "SSL certificate expiring soon", customer: "Vikram Singh", priority: "Medium", pColor: "bg-amber-100 text-amber-800", status: "Open", sColor: "bg-amber-100 text-amber-800", time: "1 day ago" },
    { id: "#1230", title: "Template customization request", customer: "Sneha Gupta", priority: "Low", pColor: "bg-gray-100 text-gray-700", status: "Resolved", sColor: "bg-green-100 text-green-800", time: "2 days ago" },
    { id: "#1229", title: "Contact form not sending emails", customer: "Rahul Jain", priority: "High", pColor: "bg-red-100 text-red-800", status: "In Progress", sColor: "bg-blue-100 text-blue-800", time: "2 days ago" },
];

const CANNED_REPLIES = [
    "We're looking into this and will update you shortly.",
    "Could you please share a screenshot of the issue?",
    "This has been resolved. Please clear your cache and try again.",
    "We've escalated this to our technical team. Expected resolution: 24 hours.",
    "Your website is back online. Please verify and let us know.",
];

export default function AdminTicketsPage() {
    const [selectedTicket, setSelectedTicket] = useState<string | null>(null);

    return (
        <>
            <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 mb-1">Support Tickets</h1>
                    <p className="text-sm text-gray-500">Manage customer support tickets with canned replies.</p>
                </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-gray-50 border-b border-gray-200">
                                {["ID", "Title", "Customer", "Priority", "Status", "Time", ""].map((h) => (
                                    <th key={h} className="px-6 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">{h}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {TICKETS.map((t) => (
                                <React.Fragment key={t.id}>
                                    <tr className="border-b border-gray-100 hover:bg-gray-50 transition cursor-pointer" onClick={() => setSelectedTicket(selectedTicket === t.id ? null : t.id)}>
                                        <td className="px-6 py-4 text-sm text-gray-400 font-mono">{t.id}</td>
                                        <td className="px-6 py-4 text-sm font-semibold text-gray-900">{t.title}</td>
                                        <td className="px-6 py-4 text-sm text-gray-600">{t.customer}</td>
                                        <td className="px-6 py-4"><span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${t.pColor}`}>{t.priority}</span></td>
                                        <td className="px-6 py-4"><span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${t.sColor}`}>{t.status}</span></td>
                                        <td className="px-6 py-4 text-sm text-gray-500">{t.time}</td>
                                        <td className="px-6 py-4 text-sm text-primary cursor-pointer">
                                            {selectedTicket === t.id ? "Close" : "Reply"}
                                        </td>
                                    </tr>
                                    {selectedTicket === t.id && (
                                        <tr>
                                            <td colSpan={7} className="px-6 py-4 bg-gray-50 border-b border-gray-200">
                                                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">Quick Replies</p>
                                                <div className="flex flex-wrap gap-2 mb-4">
                                                    {CANNED_REPLIES.map((r, i) => (
                                                        <button key={i} className="text-xs bg-white border border-gray-200 px-3 py-1.5 rounded-lg text-gray-600 hover:border-primary hover:text-primary transition text-left">
                                                            {r}
                                                        </button>
                                                    ))}
                                                </div>
                                                <div className="flex gap-2">
                                                    <input placeholder="Type a custom reply..." className="flex-1 px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-100" />
                                                    <button className="bg-primary text-white text-sm font-semibold px-5 py-2.5 rounded-xl hover:bg-primary-700 transition">Send</button>
                                                </div>
                                            </td>
                                        </tr>
                                    )}
                                </React.Fragment>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </>
    );
}
