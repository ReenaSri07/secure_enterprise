import React, { useState } from 'react';
import {
  BarChart3,
  Calendar,
  Search,
  FileText,
  DollarSign,
  Clock,
  TrendingUp,
  ShieldAlert,
} from 'lucide-react';

export const AnalyticsView: React.FC = () => {
  const [dateRange, setDateRange] = useState<'today' | '7d' | '30d' | '90d'>('7d');

  const topTopics = [
    { topic: 'Employee Leave & PTO Policies', count: 482, percent: 34 },
    { topic: 'Engineering TypeScript & CI/CD Standards', count: 320, percent: 23 },
    { topic: 'Expense Reimbursements & Travel Caps', count: 265, percent: 19 },
    { topic: 'Health & Dental Benefits Coverage', count: 184, percent: 13 },
    { topic: 'Remote Work Ergonomics & Stipends', count: 155, percent: 11 },
  ];

  const topDocuments = [
    { title: 'Employee_Handbook.pdf', accesses: 1120, department: 'HR', score: '98% relevance' },
    { title: 'Engineering_Guidelines.pdf', accesses: 890, department: 'Engineering', score: '96% relevance' },
    { title: 'HR_Leave_Policy.pdf', accesses: 740, department: 'HR', score: '94% relevance' },
    { title: 'Finance_Expense_Policy.pdf', accesses: 610, department: 'Finance', score: '91% relevance' },
    { title: 'Security_Policy.pdf', accesses: 480, department: 'Security', score: '89% relevance' },
  ];

  return (
    <div className="p-6 md:p-8 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
            <span>Knowledge Usage & Telemetry Analytics</span>
            <span className="text-xs font-mono font-normal text-indigo-400 bg-indigo-950/60 border border-indigo-800/60 px-2 py-0.5 rounded">
              Audited Logs
            </span>
          </h1>
          <p className="text-xs md:text-sm text-slate-400 mt-0.5">
            Cross-department inquiry volume, document utilization density, and latency SLAs.
          </p>
        </div>

        {/* Date Filter Tabs */}
        <div className="flex items-center bg-slate-900 border border-slate-800 rounded-lg p-1 text-xs self-start sm:self-auto">
          {(['today', '7d', '30d', '90d'] as const).map(range => (
            <button
              key={range}
              onClick={() => setDateRange(range)}
              className={`px-3 py-1 rounded font-medium transition-colors ${
                dateRange === range ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {range === 'today' ? 'Today' : `${range.replace('d', '')} Days`}
            </button>
          ))}
        </div>
      </div>

      {/* Metric Highlights */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-4 rounded-xl bg-slate-900/70 border border-slate-800">
          <span className="text-slate-400 text-xs">Total Queries</span>
          <div className="text-2xl font-bold font-mono text-white mt-1 tabular-nums">2,840</div>
          <div className="text-[10px] text-emerald-400 mt-0.5">+14% vs previous period</div>
        </div>

        <div className="p-4 rounded-xl bg-slate-900/70 border border-slate-800">
          <span className="text-slate-400 text-xs">Blocked Security Access</span>
          <div className="text-2xl font-bold font-mono text-rose-400 mt-1 tabular-nums">34</div>
          <div className="text-[10px] text-slate-400 mt-0.5">100% intercepted safely</div>
        </div>

        <div className="p-4 rounded-xl bg-slate-900/70 border border-slate-800">
          <span className="text-slate-400 text-xs">Average Response SLA</span>
          <div className="text-2xl font-bold font-mono text-sky-400 mt-1 tabular-nums">2.8s</div>
          <div className="text-[10px] text-emerald-400 mt-0.5">Under 4.0s SLA target</div>
        </div>

        <div className="p-4 rounded-xl bg-slate-900/70 border border-slate-800">
          <span className="text-slate-400 text-xs">Estimated Monthly Spend</span>
          <div className="text-2xl font-bold font-mono text-emerald-400 mt-1 tabular-nums">$78.40</div>
          <div className="text-[10px] text-slate-400 mt-0.5">Avg $0.0028 per inquiry</div>
        </div>
      </div>

      {/* Top Searched Topics & Top Accessed Documents */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Most Searched Topics */}
        <div className="lg:col-span-6 p-5 rounded-xl bg-slate-900/70 border border-slate-800 space-y-4">
          <h2 className="text-sm font-bold text-white flex items-center gap-2">
            <Search size={15} className="text-indigo-400" />
            <span>Most Searched Knowledge Topics</span>
          </h2>

          <div className="space-y-3 pt-1">
            {topTopics.map((item, idx) => (
              <div key={idx} className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-300 font-medium">{item.topic}</span>
                  <span className="font-mono text-slate-400 tabular-nums">
                    {item.count} queries ({item.percent}%)
                  </span>
                </div>
                <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-indigo-500" style={{ width: `${item.percent}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Most Accessed Documents */}
        <div className="lg:col-span-6 p-5 rounded-xl bg-slate-900/70 border border-slate-800 space-y-4">
          <h2 className="text-sm font-bold text-white flex items-center gap-2">
            <FileText size={15} className="text-indigo-400" />
            <span>Most Accessed Enterprise Documents</span>
          </h2>

          <div className="divide-y divide-slate-800/60">
            {topDocuments.map((doc, idx) => (
              <div key={idx} className="py-2.5 flex items-center justify-between text-xs">
                <div>
                  <div className="font-semibold text-slate-200">{doc.title}</div>
                  <div className="text-[11px] font-mono text-slate-400">{doc.department}</div>
                </div>
                <div className="text-right">
                  <span className="font-mono font-bold text-white block tabular-nums">
                    {doc.accesses} hits
                  </span>
                  <span className="font-mono text-[10px] text-emerald-400">{doc.score}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
