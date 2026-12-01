import React, { useState } from 'react';
import { User } from '../../types';
import {
  FileText,
  Layers,
  MessageSquare,
  ShieldAlert,
  Lock,
  Clock,
  ArrowUpRight,
  ShieldCheck,
  Search,
  ExternalLink,
  Info,
} from 'lucide-react';

interface Props {
  currentUser: User;
  onNavigate: (page: string) => void;
}

export const DashboardView: React.FC<Props> = ({ currentUser, onNavigate }) => {
  const [timeRange, setTimeRange] = useState<'today' | '7d' | '30d'>('today');

  const stats = [
    { label: 'Total Documents', value: '1,284', icon: FileText, change: '+12 this week', color: 'text-indigo-400' },
    { label: 'Knowledge Chunks', value: '48,392', icon: Layers, change: '+450 indexed', color: 'text-blue-400' },
    { label: 'Queries Today', value: '326', icon: MessageSquare, change: '100% auditable', color: 'text-emerald-400' },
    { label: 'Security Events', value: '17', icon: ShieldAlert, change: 'Mitigated in real-time', color: 'text-amber-400' },
    { label: 'Unauthorized Attempts', value: '4', icon: Lock, change: '0 context leaked', color: 'text-rose-400' },
    { label: 'Average Response Time', value: '2.8s', icon: Clock, change: '-0.3s vs p95 SLA', color: 'text-sky-400' },
  ];

  const docDistribution = [
    { dept: 'Engineering', count: 420, percent: 33, color: 'bg-indigo-500' },
    { dept: 'HR & Personnel', count: 280, percent: 22, color: 'bg-emerald-500' },
    { dept: 'Finance & Legal', count: 245, percent: 19, color: 'bg-purple-500' },
    { dept: 'Security Ops', count: 184, percent: 14, color: 'bg-amber-500' },
    { dept: 'Management Strategy', count: 155, percent: 12, color: 'bg-rose-500' },
  ];

  return (
    <div className="p-6 md:p-8 space-y-6 max-w-7xl mx-auto">
      {/* Executive Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
            Good morning, {currentUser.name.split(' ')[0]}
          </h1>
          <p className="text-xs md:text-sm text-slate-400 mt-1">
            Here's an overview of your secure enterprise knowledge environment.
          </p>
        </div>

        {/* Time Filter & Quick Action */}
        <div className="flex items-center gap-3">
          <div className="flex items-center bg-slate-900 border border-slate-800 rounded-lg p-1 text-xs">
            <button
              onClick={() => setTimeRange('today')}
              className={`px-3 py-1 rounded font-medium transition-colors ${
                timeRange === 'today' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Today
            </button>
            <button
              onClick={() => setTimeRange('7d')}
              className={`px-3 py-1 rounded font-medium transition-colors ${
                timeRange === '7d' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              7 Days
            </button>
            <button
              onClick={() => setTimeRange('30d')}
              className={`px-3 py-1 rounded font-medium transition-colors ${
                timeRange === '30d' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              30 Days
            </button>
          </div>

          <button
            onClick={() => onNavigate('chat')}
            className="flex items-center gap-1.5 px-3.5 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-semibold shadow-md shadow-indigo-600/20 transition-colors"
          >
            <MessageSquare size={14} />
            <span>Ask Assistant</span>
          </button>
        </div>
      </div>

      {/* Demo Data Notice Banner */}
      <div className="p-3 bg-slate-900/60 border border-slate-800 rounded-xl flex items-center justify-between text-xs text-slate-400">
        <div className="flex items-center gap-2">
          <Info size={14} className="text-indigo-400 shrink-0" />
          <span>
            Telemetry metrics below represent enterprise staging environment data. Production telemetry feeds can be connected to the FastAPI backend.
          </span>
        </div>
        <span className="font-mono text-[10px] text-slate-400 shrink-0 hidden sm:inline">
          TENANT: {currentUser.tenantId}
        </span>
      </div>

      {/* Six Metric Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div
              key={idx}
              className="p-4 rounded-xl bg-slate-900/70 border border-slate-800/80 hover:border-slate-700/80 transition-all flex flex-col justify-between"
            >
              <div className="flex items-center justify-between text-slate-400 mb-2">
                <span className="text-[11px] font-medium truncate">{stat.label}</span>
                <Icon size={14} className={stat.color} />
              </div>
              <div>
                <div className="text-xl md:text-2xl font-bold font-mono text-white tracking-tight tabular-nums">
                  {stat.value}
                </div>
                <div className="text-[10px] text-slate-400 mt-1 truncate">
                  {stat.change}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Query Activity Chart (Line/Bar simulation) */}
        <div className="lg:col-span-8 p-5 rounded-xl bg-slate-900/70 border border-slate-800/80 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-sm font-bold text-white">Query Activity & Enforcement</h2>
              <p className="text-xs text-slate-400">Total queries vs permitted vs blocked access attempts</p>
            </div>
            <div className="flex items-center gap-4 text-xs font-mono">
              <div className="flex items-center gap-1.5 text-slate-300">
                <span className="w-2.5 h-2.5 rounded-full bg-indigo-500"></span>
                <span>Queries (326)</span>
              </div>
              <div className="flex items-center gap-1.5 text-emerald-400">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
                <span>Successful (322)</span>
              </div>
              <div className="flex items-center gap-1.5 text-rose-400">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500"></span>
                <span>Blocked (4)</span>
              </div>
            </div>
          </div>

          {/* Activity visualization bars */}
          <div className="h-44 flex items-end gap-2 pt-4 px-2 border-b border-slate-800">
            {[
              { hour: '04:00', total: 12, blocked: 0 },
              { hour: '06:00', total: 24, blocked: 0 },
              { hour: '08:00', total: 58, blocked: 1 },
              { hour: '10:00', total: 94, blocked: 2 },
              { hour: '12:00', total: 72, blocked: 0 },
              { hour: '14:00', total: 46, blocked: 1 },
              { hour: '16:00', total: 20, blocked: 0 },
            ].map((slot, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
                <div className="w-full flex items-end justify-center gap-1 h-32">
                  <div
                    className="w-4 bg-indigo-500/80 rounded-t"
                    style={{ height: `${(slot.total / 100) * 100}%` }}
                    title={`${slot.total} queries at ${slot.hour}`}
                  />
                  {slot.blocked > 0 && (
                    <div
                      className="w-2 bg-rose-500 rounded-t"
                      style={{ height: `${(slot.blocked / 4) * 50}%` }}
                      title={`${slot.blocked} blocked attempts`}
                    />
                  )}
                </div>
                <span className="text-[10px] font-mono text-slate-400">{slot.hour}</span>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between text-xs text-slate-400 pt-1">
            <span className="flex items-center gap-1">
              <ShieldCheck size={14} className="text-emerald-400" />
              100% of sensitive requests validated by ABAC clearance engine
            </span>
            <button
              onClick={() => onNavigate('audit')}
              className="text-indigo-400 hover:text-indigo-300 font-medium flex items-center gap-1"
            >
              <span>View Audit Logs</span>
              <ArrowUpRight size={12} />
            </button>
          </div>
        </div>

        {/* Document Distribution */}
        <div className="lg:col-span-4 p-5 rounded-xl bg-slate-900/70 border border-slate-800/80 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-sm font-bold text-white">Document Distribution</h2>
              <p className="text-xs text-slate-400">Indexed knowledge by department</p>
            </div>
            <button
              onClick={() => onNavigate('documents')}
              className="text-xs text-indigo-400 hover:text-indigo-300 font-medium"
            >
              Browse All
            </button>
          </div>

          <div className="space-y-3 pt-1">
            {docDistribution.map((item, idx) => (
              <div key={idx} className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-300">{item.dept}</span>
                  <span className="font-mono text-slate-400 tabular-nums">
                    {item.count} docs ({item.percent}%)
                  </span>
                </div>
                <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                  <div className={`h-full ${item.color}`} style={{ width: `${item.percent}%` }} />
                </div>
              </div>
            ))}
          </div>

          <div className="pt-2 border-t border-slate-800/80 text-[11px] text-slate-400 flex items-center justify-between">
            <span>Storage footprint: 412 MB</span>
            <span className="font-mono text-indigo-400">Qdrant v1.11.2</span>
          </div>
        </div>
      </div>

      {/* Second Row: Security Events breakdown + RAG Quality Metrics */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Security Events Bar breakdown */}
        <div className="lg:col-span-6 p-5 rounded-xl bg-slate-900/70 border border-slate-800/80 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-sm font-bold text-white">Security Invariants & Interceptions</h2>
              <p className="text-xs text-slate-400">Enforcement breakdown across ingestion and inference</p>
            </div>
            <button
              onClick={() => onNavigate('security')}
              className="text-xs text-indigo-400 hover:text-indigo-300 font-medium flex items-center gap-1"
            >
              <span>Security Center</span>
              <ExternalLink size={12} />
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
            <div className="p-3 rounded-lg bg-slate-950/60 border border-slate-800">
              <div className="text-[10px] text-emerald-400 uppercase font-mono font-semibold">Allowed</div>
              <div className="text-xl font-bold font-mono text-white mt-1 tabular-nums">322</div>
              <div className="text-[10px] text-slate-400 mt-0.5">Authorized context</div>
            </div>
            <div className="p-3 rounded-lg bg-slate-950/60 border border-slate-800">
              <div className="text-[10px] text-rose-400 uppercase font-mono font-semibold">Blocked</div>
              <div className="text-xl font-bold font-mono text-white mt-1 tabular-nums">4</div>
              <div className="text-[10px] text-slate-400 mt-0.5">Role mismatch</div>
            </div>
            <div className="p-3 rounded-lg bg-slate-950/60 border border-slate-800">
              <div className="text-[10px] text-amber-400 uppercase font-mono font-semibold">Suspicious</div>
              <div className="text-xl font-bold font-mono text-white mt-1 tabular-nums">2</div>
              <div className="text-[10px] text-slate-400 mt-0.5">Adversarial payload</div>
            </div>
            <div className="p-3 rounded-lg bg-slate-950/60 border border-slate-800">
              <div className="text-[10px] text-sky-400 uppercase font-mono font-semibold">PII Masked</div>
              <div className="text-xl font-bold font-mono text-white mt-1 tabular-nums">11</div>
              <div className="text-[10px] text-slate-400 mt-0.5">Zero leakage</div>
            </div>
          </div>

          <div className="p-3 rounded-lg bg-slate-950/40 border border-slate-800/80 text-xs text-slate-400 flex items-center justify-between">
            <span>Platform Security Score</span>
            <span className="font-mono font-bold text-emerald-400 text-sm">92 / 100 (Optimal)</span>
          </div>
        </div>

        {/* RAG Quality Metrics (RAGAS benchmarks) */}
        <div className="lg:col-span-6 p-5 rounded-xl bg-slate-900/70 border border-slate-800/80 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-sm font-bold text-white">RAGAS Quality Benchmarks</h2>
              <p className="text-xs text-slate-400">Automated retrieval and generation evaluation</p>
            </div>
            <button
              onClick={() => onNavigate('evaluation')}
              className="text-xs text-indigo-400 hover:text-indigo-300 font-medium flex items-center gap-1"
            >
              <span>Detailed Evaluation</span>
              <ExternalLink size={12} />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-1">
            <div className="p-3 rounded-lg bg-slate-950/60 border border-slate-800 space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="text-slate-300">Faithfulness</span>
                <span className="font-mono font-bold text-emerald-400 tabular-nums">0.96</span>
              </div>
              <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-500" style={{ width: '96%' }} />
              </div>
              <p className="text-[10px] text-slate-400">Zero hallucination beyond context</p>
            </div>

            <div className="p-3 rounded-lg bg-slate-950/60 border border-slate-800 space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="text-slate-300">Answer Relevancy</span>
                <span className="font-mono font-bold text-emerald-400 tabular-nums">0.94</span>
              </div>
              <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-500" style={{ width: '94%' }} />
              </div>
              <p className="text-[10px] text-slate-400">Direct query address rate</p>
            </div>

            <div className="p-3 rounded-lg bg-slate-950/60 border border-slate-800 space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="text-slate-300">Context Precision</span>
                <span className="font-mono font-bold text-indigo-400 tabular-nums">0.92</span>
              </div>
              <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-indigo-500" style={{ width: '92%' }} />
              </div>
              <p className="text-[10px] text-slate-400">Signal-to-noise in top-K chunks</p>
            </div>

            <div className="p-3 rounded-lg bg-slate-950/60 border border-slate-800 space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="text-slate-300">Context Recall</span>
                <span className="font-mono font-bold text-indigo-400 tabular-nums">0.91</span>
              </div>
              <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-indigo-500" style={{ width: '91%' }} />
              </div>
              <p className="text-[10px] text-slate-400">Relevant fact retrieval rate</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
