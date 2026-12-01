import React, { useState, useEffect } from 'react';
import { auditService } from '../../services/auditService';
import { AuditLogEntry, Role } from '../../types';
import {
  FileSpreadsheet,
  Download,
  Filter,
  Search,
  ShieldCheck,
  ShieldAlert,
  AlertTriangle,
  RotateCcw,
  Check,
} from 'lucide-react';

export const AuditLogsView: React.FC = () => {
  const [logs, setLogs] = useState<AuditLogEntry[]>(auditService.getLogs());
  const [searchQuery, setSearchQuery] = useState('');
  const [actionFilter, setActionFilter] = useState('ALL');
  const [resultFilter, setResultFilter] = useState('ALL');
  const [severityFilter, setSeverityFilter] = useState('ALL');

  useEffect(() => {
    const unsub = auditService.subscribe(() => {
      setLogs([...auditService.getLogs()]);
    });
    return unsub;
  }, []);

  const filteredLogs = logs.filter(log => {
    const matchesSearch =
      log.userName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.userEmail.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (log.queryText && log.queryText.toLowerCase().includes(searchQuery.toLowerCase())) ||
      log.resourceTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.details.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesAction = actionFilter === 'ALL' || log.action === actionFilter;
    const matchesResult = resultFilter === 'ALL' || log.result === resultFilter;
    const matchesSeverity = severityFilter === 'ALL' || log.severity === severityFilter;

    return matchesSearch && matchesAction && matchesResult && matchesSeverity;
  });

  const getResultBadge = (result: string) => {
    if (result === 'ALLOWED') {
      return (
        <span className="font-mono text-[10px] text-emerald-400 font-bold bg-emerald-950/60 border border-emerald-800/80 px-2 py-0.5 rounded">
          ALLOWED
        </span>
      );
    }
    return (
      <span className="font-mono text-[10px] text-rose-400 font-bold bg-rose-950/60 border border-rose-800/80 px-2 py-0.5 rounded">
        DENIED
      </span>
    );
  };

  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case 'CRITICAL':
        return <span className="font-mono text-[10px] text-rose-400 font-bold">CRITICAL</span>;
      case 'HIGH':
        return <span className="font-mono text-[10px] text-amber-400 font-bold">HIGH</span>;
      case 'MEDIUM':
        return <span className="font-mono text-[10px] text-sky-400 font-bold">MEDIUM</span>;
      default:
        return <span className="font-mono text-[10px] text-emerald-400 font-bold">LOW</span>;
    }
  };

  return (
    <div className="p-6 md:p-8 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
            <span>Enterprise Audit & Compliance Trail</span>
            <span className="text-xs font-mono font-normal text-slate-400">
              ({logs.length} immutable events)
            </span>
          </h1>
          <p className="text-xs md:text-sm text-slate-400 mt-0.5">
            Cryptographically timestamped audit log of all knowledge retrieval queries, permission changes, and block actions.
          </p>
        </div>

        <button
          onClick={() => auditService.exportToCsv()}
          className="flex items-center gap-2 px-3.5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-semibold shadow-md shadow-indigo-600/20 transition-colors self-start sm:self-auto"
        >
          <Download size={14} />
          <span>Export Audit Trail (CSV)</span>
        </button>
      </div>

      {/* Filter and Search Controls */}
      <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search by user, query text, resource, or details..."
            className="w-full pl-9 pr-4 py-2 bg-slate-900 border border-slate-800 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          {/* Action Filter */}
          <div className="flex items-center gap-1.5 bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1">
            <span className="text-slate-400">Action:</span>
            <select
              value={actionFilter}
              onChange={e => setActionFilter(e.target.value)}
              className="bg-transparent text-white font-medium focus:outline-none cursor-pointer"
            >
              <option value="ALL">All Actions</option>
              <option value="QUERY">QUERY</option>
              <option value="DOCUMENT_ACCESS">DOCUMENT_ACCESS</option>
              <option value="PERMISSION_UPDATE">PERMISSION_UPDATE</option>
              <option value="DOCUMENT_UPLOAD">DOCUMENT_UPLOAD</option>
              <option value="POLICY_CHANGE">POLICY_CHANGE</option>
            </select>
          </div>

          {/* Result Filter */}
          <div className="flex items-center gap-1.5 bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1">
            <span className="text-slate-400">Result:</span>
            <select
              value={resultFilter}
              onChange={e => setResultFilter(e.target.value)}
              className="bg-transparent text-white font-medium focus:outline-none cursor-pointer"
            >
              <option value="ALL">All Results</option>
              <option value="ALLOWED">ALLOWED</option>
              <option value="DENIED">DENIED</option>
            </select>
          </div>

          {/* Severity Filter */}
          <div className="flex items-center gap-1.5 bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1">
            <span className="text-slate-400">Severity:</span>
            <select
              value={severityFilter}
              onChange={e => setSeverityFilter(e.target.value)}
              className="bg-transparent text-white font-medium focus:outline-none cursor-pointer"
            >
              <option value="ALL">All Severity</option>
              <option value="CRITICAL">CRITICAL</option>
              <option value="HIGH">HIGH</option>
              <option value="MEDIUM">MEDIUM</option>
              <option value="LOW">LOW</option>
            </select>
          </div>
        </div>
      </div>

      {/* Audit Log Table */}
      <div className="rounded-xl border border-slate-800 bg-slate-900/70 overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-800 bg-slate-950/60 text-slate-400 font-mono text-[11px] uppercase tracking-wider">
                <th className="py-3 px-4 font-semibold whitespace-nowrap">Timestamp</th>
                <th className="py-3 px-3 font-semibold">User</th>
                <th className="py-3 px-3 font-semibold">Action</th>
                <th className="py-3 px-3 font-semibold">Query / Resource</th>
                <th className="py-3 px-3 font-semibold text-center">Result</th>
                <th className="py-3 px-3 font-semibold">Severity</th>
                <th className="py-3 px-4 font-semibold">Security Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {filteredLogs.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-slate-400">
                    No audit records match the selected filters.
                  </td>
                </tr>
              ) : (
                filteredLogs.map(log => (
                  <tr key={log.id} className="hover:bg-slate-800/40 transition-colors">
                    {/* Timestamp */}
                    <td className="py-3.5 px-4 font-mono text-[11px] text-slate-400 whitespace-nowrap">
                      {log.timestamp}
                    </td>

                    {/* User */}
                    <td className="py-3.5 px-3">
                      <div className="font-semibold text-white">{log.userName}</div>
                      <div className="text-[10px] font-mono text-slate-400">{log.userEmail} ({log.userRole})</div>
                    </td>

                    {/* Action */}
                    <td className="py-3.5 px-3 font-mono font-bold text-[11px] text-indigo-400">
                      {log.action}
                    </td>

                    {/* Query / Resource */}
                    <td className="py-3.5 px-3 max-w-xs">
                      {log.queryText && (
                        <div className="font-medium text-slate-200 truncate">
                          "{log.queryText}"
                        </div>
                      )}
                      <div className="text-[11px] font-mono text-slate-400 truncate">
                        {log.resourceTitle}
                      </div>
                    </td>

                    {/* Result */}
                    <td className="py-3.5 px-3 text-center whitespace-nowrap">
                      {getResultBadge(log.result)}
                    </td>

                    {/* Severity */}
                    <td className="py-3.5 px-3">
                      {getSeverityBadge(log.severity)}
                    </td>

                    {/* Security Details */}
                    <td className="py-3.5 px-4 text-slate-400 text-[11px] leading-relaxed max-w-sm">
                      {log.details}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
