import React from "react";

const STATS = [
  { label: "Page Views", value: "12,453", change: "+14.2%", up: true, icon: "👁️" },
  { label: "Total Leads", value: "84", change: "+8.1%", up: true, icon: "📋" },
  { label: "Conversion Rate", value: "3.2%", change: "+0.4%", up: true, icon: "📈" },
  { label: "Avg. Session", value: "2m 34s", change: "-0.2s", up: false, icon: "⏱️" },
];

const CHART_DATA = [35, 42, 28, 50, 44, 58, 52, 64, 58, 72, 65, 80];

const LEADS = [
  { name: "Aman Singh", email: "aman@gmail.com", time: "2 min ago", initial: "AS" },
  { name: "Priya Mehta", email: "priya@outlook.com", time: "1 hr ago", initial: "PM" },
  { name: "Rahul Jain", email: "rahul.j@yahoo.com", time: "3 hrs ago", initial: "RJ" },
  { name: "Sneha Gupta", email: "sneha.g@gmail.com", time: "5 hrs ago", initial: "SG" },
];

export default function DashboardOverview() {
  return (
    <>
      {/* Stats grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
        {STATS.map((s) => (
          <div key={s.label} className="bg-white rounded-2xl border border-gray-200 p-6 hover:shadow-card transition">
            <span className="text-xl mb-3 block">{s.icon}</span>
            <div className="text-3xl font-extrabold text-gray-900 mb-1">{s.value}</div>
            <div className="text-sm text-gray-500">{s.label}</div>
            <div className={`text-xs font-semibold mt-2 ${s.up ? "text-accent" : "text-red-500"}`}>
              {s.change}
            </div>
          </div>
        ))}
      </div>

      {/* Chart + Leads */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-8">
        {/* Chart */}
        <div className="xl:col-span-2 bg-white rounded-2xl border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Page Views</h3>
            <span className="text-sm text-primary font-medium cursor-pointer hover:text-primary-700">View Report</span>
          </div>
          <div className="h-[200px] flex items-end gap-2">
            {CHART_DATA.map((h, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1">
                <div
                  className={`w-full rounded-t-md transition-all ${i === CHART_DATA.length - 1 ? "bg-primary" : "bg-primary-100"}`}
                  style={{ height: `${h}%` }}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Recent Leads */}
        <div className="bg-white rounded-2xl border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Recent Leads</h3>
            <a href="/dashboard/leads" className="text-sm text-primary font-medium no-underline hover:text-primary-700">View All</a>
          </div>
          <div className="flex flex-col gap-4">
            {LEADS.map((l) => (
              <div key={l.email} className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center text-xs font-bold text-primary flex-shrink-0">
                  {l.initial}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-gray-900 truncate">{l.name}</p>
                  <p className="text-xs text-gray-400 truncate">{l.email}</p>
                </div>
                <span className="text-xs text-gray-400 flex-shrink-0">{l.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Status cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-gray-200 p-6">
          <h3 className="text-base font-semibold text-gray-900 mb-4">Website Status</h3>
          <div className="flex items-center gap-3 mb-4">
            <span className="w-3 h-3 rounded-full bg-accent animate-pulse" />
            <span className="text-sm font-medium text-gray-700">Live & Active</span>
          </div>
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div className="bg-gray-50 rounded-lg p-3"><span className="text-gray-400 block text-xs mb-1">Template</span><span className="font-medium text-gray-900">Restaurant</span></div>
            <div className="bg-gray-50 rounded-lg p-3"><span className="text-gray-400 block text-xs mb-1">Pages</span><span className="font-medium text-gray-900">6 pages</span></div>
            <div className="bg-gray-50 rounded-lg p-3"><span className="text-gray-400 block text-xs mb-1">SSL</span><span className="font-medium text-accent">Active</span></div>
            <div className="bg-gray-50 rounded-lg p-3"><span className="text-gray-400 block text-xs mb-1">Last Update</span><span className="font-medium text-gray-900">2 days ago</span></div>
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-gray-200 p-6">
          <h3 className="text-base font-semibold text-gray-900 mb-4">Domain Status</h3>
          <div className="flex items-center gap-3 mb-4">
            <span className="w-3 h-3 rounded-full bg-accent" />
            <span className="text-sm font-medium text-gray-700">mybusiness.com — Connected</span>
          </div>
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div className="bg-gray-50 rounded-lg p-3"><span className="text-gray-400 block text-xs mb-1">Registrar</span><span className="font-medium text-gray-900">GoDaddy</span></div>
            <div className="bg-gray-50 rounded-lg p-3"><span className="text-gray-400 block text-xs mb-1">Expires</span><span className="font-medium text-gray-900">Dec 2026</span></div>
            <div className="bg-gray-50 rounded-lg p-3"><span className="text-gray-400 block text-xs mb-1">DNS</span><span className="font-medium text-accent">Verified</span></div>
            <div className="bg-gray-50 rounded-lg p-3"><span className="text-gray-400 block text-xs mb-1">Plan</span><span className="font-medium text-gray-900">Growth</span></div>
          </div>
        </div>
      </div>
    </>
  );
}
