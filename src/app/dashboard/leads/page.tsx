import React from "react";

const LEADS = [
    { name: "Aman Singh", email: "aman@gmail.com", phone: "+91 98765 43210", source: "Contact Form", date: "Mar 7, 2026" },
    { name: "Priya Mehta", email: "priya@outlook.com", phone: "+91 87654 32109", source: "WhatsApp", date: "Mar 7, 2026" },
    { name: "Rahul Jain", email: "rahul@yahoo.com", phone: "+91 76543 21098", source: "Contact Form", date: "Mar 6, 2026" },
    { name: "Sneha Gupta", email: "sneha@gmail.com", phone: "+91 65432 10987", source: "Booking", date: "Mar 6, 2026" },
    { name: "Vikram Patel", email: "vikram@example.com", phone: "+91 54321 09876", source: "Contact Form", date: "Mar 5, 2026" },
    { name: "Anita Sharma", email: "anita@gmail.com", phone: "+91 43210 98765", source: "WhatsApp", date: "Mar 5, 2026" },
];

export default function LeadsPage() {
    return (
        <>
            <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-1">Leads Management</h2>
                    <p className="text-sm text-gray-500">View, manage, and export your form submissions.</p>
                </div>
                <div className="flex gap-3">
                    <button className="text-sm font-medium text-gray-600 border border-gray-200 px-4 py-2 rounded-xl hover:border-primary hover:text-primary transition">Export CSV</button>
                    <button className="text-sm font-semibold text-white bg-primary px-4 py-2 rounded-xl hover:bg-primary-700 transition">+ Add Lead</button>
                </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-gray-50 border-b border-gray-200">
                                {["Name", "Email", "Phone", "Source", "Date", "Action"].map((h) => (
                                    <th key={h} className="px-6 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">{h}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {LEADS.map((l) => (
                                <tr key={l.email} className="border-b border-gray-100 hover:bg-gray-50 transition">
                                    <td className="px-6 py-4 text-sm font-semibold text-gray-900">{l.name}</td>
                                    <td className="px-6 py-4 text-sm text-gray-600">{l.email}</td>
                                    <td className="px-6 py-4 text-sm text-gray-600">{l.phone}</td>
                                    <td className="px-6 py-4"><span className="text-xs font-medium bg-primary-100 text-primary px-2.5 py-0.5 rounded-full">{l.source}</span></td>
                                    <td className="px-6 py-4 text-sm text-gray-500">{l.date}</td>
                                    <td className="px-6 py-4"><button className="text-sm text-gray-500 hover:text-primary transition">View</button></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <div className="flex items-center justify-between px-6 py-4 border-t border-gray-200">
                    <span className="text-sm text-gray-400">Showing 1-6 of 84 leads</span>
                    <div className="flex gap-2">
                        <button className="text-sm font-medium text-gray-500 border border-gray-200 px-3 py-1.5 rounded-lg hover:border-primary hover:text-primary transition">Previous</button>
                        <button className="text-sm font-medium text-gray-500 border border-gray-200 px-3 py-1.5 rounded-lg hover:border-primary hover:text-primary transition">Next</button>
                    </div>
                </div>
            </div>
        </>
    );
}
