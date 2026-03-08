import React from "react";

const TEMPLATES = [
    { name: "Restaurant", emoji: "🍽️", color: "from-amber-100 to-orange-50", uses: 145, status: "Active" },
    { name: "Salon", emoji: "💇", color: "from-pink-100 to-rose-50", uses: 98, status: "Active" },
    { name: "Gym", emoji: "🏋️", color: "from-blue-100 to-indigo-50", uses: 67, status: "Active" },
    { name: "Clinic", emoji: "🏥", color: "from-emerald-100 to-green-50", uses: 82, status: "Active" },
    { name: "Photographer", emoji: "📸", color: "from-violet-100 to-purple-50", uses: 54, status: "Active" },
    { name: "Real Estate", emoji: "🏠", color: "from-red-100 to-rose-50", uses: 73, status: "Active" },
    { name: "Lawyer", emoji: "⚖️", color: "from-indigo-100 to-blue-50", uses: 41, status: "Draft" },
    { name: "Repair Service", emoji: "🔧", color: "from-yellow-100 to-amber-50", uses: 36, status: "Active" },
    { name: "Coaching Institute", emoji: "📚", color: "from-teal-100 to-emerald-50", uses: 29, status: "Draft" },
];

export default function AdminTemplatesPage() {
    return (
        <>
            <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 mb-1">Template Management</h1>
                    <p className="text-sm text-gray-500">Manage all industry templates on the platform.</p>
                </div>
                <button className="text-sm font-semibold text-white bg-primary px-5 py-2.5 rounded-xl hover:bg-primary-700 transition">+ Add Template</button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {TEMPLATES.map((t) => (
                    <div key={t.name} className="bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-card transition">
                        <div className={`h-36 bg-gradient-to-br ${t.color} flex items-center justify-center text-4xl`}>
                            {t.emoji}
                        </div>
                        <div className="p-5">
                            <div className="flex items-center justify-between mb-2">
                                <h3 className="text-base font-semibold text-gray-900">{t.name}</h3>
                                <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${t.status === "Active" ? "bg-green-100 text-green-800" : "bg-amber-100 text-amber-800"}`}>
                                    {t.status}
                                </span>
                            </div>
                            <p className="text-sm text-gray-500 mb-4">{t.uses} active websites</p>
                            <div className="flex gap-2">
                                <button className="text-sm font-medium text-gray-600 border border-gray-200 px-4 py-2 rounded-xl hover:border-primary hover:text-primary transition">Edit</button>
                                <button className="text-sm text-gray-500 px-3 py-2 hover:text-gray-700 transition">Preview</button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </>
    );
}
