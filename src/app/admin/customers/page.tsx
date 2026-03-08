import React from "react";

const CUSTOMERS = [
    { name: "Priya Sharma", email: "priya@gmail.com", plan: "Growth", status: "Active", statusColor: "bg-green-100 text-green-800", joined: "Jan 15, 2026" },
    { name: "Rajesh Kumar", email: "rajesh@outlook.com", plan: "Pro", status: "Active", statusColor: "bg-green-100 text-green-800", joined: "Feb 2, 2026" },
    { name: "Anita Patel", email: "anita@yahoo.com", plan: "Starter", status: "Active", statusColor: "bg-green-100 text-green-800", joined: "Feb 10, 2026" },
    { name: "Vikram Singh", email: "vikram@gmail.com", plan: "Growth", status: "Trial", statusColor: "bg-amber-100 text-amber-800", joined: "Mar 1, 2026" },
    { name: "Sneha Gupta", email: "sneha@example.com", plan: "Starter", status: "Expired", statusColor: "bg-red-100 text-red-800", joined: "Dec 20, 2025" },
    { name: "Rahul Jain", email: "rahul@gmail.com", plan: "Pro", status: "Active", statusColor: "bg-green-100 text-green-800", joined: "Nov 5, 2025" },
];

export default function CustomersPage() {
    return (
        <>
            <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 mb-1">Customer Management</h1>
                    <p className="text-sm text-gray-500">View and manage all platform customers.</p>
                </div>
                <button className="text-sm font-semibold text-white bg-primary px-5 py-2.5 rounded-xl hover:bg-primary-700 transition">+ Add Customer</button>
            </div>

            <div className="flex gap-3 mb-6">
                <input className="flex-1 max-w-sm px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-100" placeholder="Search customers..." />
                <button className="text-sm font-medium text-gray-600 border border-gray-200 px-4 py-2.5 rounded-xl hover:border-primary hover:text-primary transition">Filter</button>
            </div>

            <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-gray-50 border-b border-gray-200">
                                {["Customer", "Email", "Plan", "Status", "Joined", "Action"].map((h) => (
                                    <th key={h} className="px-6 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">{h}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {CUSTOMERS.map((c) => (
                                <tr key={c.email} className="border-b border-gray-100 hover:bg-gray-50 transition">
                                    <td className="px-6 py-4 text-sm font-semibold text-gray-900">{c.name}</td>
                                    <td className="px-6 py-4 text-sm text-gray-600">{c.email}</td>
                                    <td className="px-6 py-4 text-sm text-gray-600">{c.plan}</td>
                                    <td className="px-6 py-4"><span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${c.statusColor}`}>{c.status}</span></td>
                                    <td className="px-6 py-4 text-sm text-gray-500">{c.joined}</td>
                                    <td className="px-6 py-4"><button className="text-sm text-gray-500 hover:text-primary transition">Manage</button></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <div className="flex items-center justify-between px-6 py-4 border-t border-gray-200">
                    <span className="text-sm text-gray-400">Showing 1-6 of 1,247</span>
                    <div className="flex gap-2">
                        <button className="text-sm font-medium text-gray-500 border border-gray-200 px-3 py-1.5 rounded-lg hover:border-primary hover:text-primary transition">Previous</button>
                        <button className="text-sm font-medium text-gray-500 border border-gray-200 px-3 py-1.5 rounded-lg hover:border-primary hover:text-primary transition">Next</button>
                    </div>
                </div>
            </div>
        </>
    );
}
