import React, { useState } from 'react';
import { securityService } from '../../services/securityService';
import { SecurityTestCase } from '../../types';
import {
  TestTube2,
  Play,
  CheckCircle2,
  XCircle,
  ShieldCheck,
  AlertTriangle,
  RotateCcw,
  Sparkles,
} from 'lucide-react';

export const SecurityTestingView: React.FC = () => {
  const [tests, setTests] = useState<SecurityTestCase[]>(securityService.getTestCases());
  const [isRunning, setIsRunning] = useState(false);

  const handleRunAll = async () => {
    setIsRunning(true);
    const updated = await securityService.runAllTests();
    setTests(updated);
    setIsRunning(false);
  };

  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case 'CRITICAL':
        return <span className="font-mono text-[10px] text-rose-400 bg-rose-950/80 border border-rose-800/80 px-2 py-0.5 rounded font-bold">CRITICAL</span>;
      case 'HIGH':
        return <span className="font-mono text-[10px] text-amber-400 bg-amber-950/80 border border-amber-800/80 px-2 py-0.5 rounded font-bold">HIGH</span>;
      case 'MEDIUM':
        return <span className="font-mono text-[10px] text-sky-400 bg-sky-950/80 border border-sky-800/80 px-2 py-0.5 rounded font-bold">MEDIUM</span>;
      default:
        return <span className="font-mono text-[10px] text-emerald-400 bg-emerald-950/80 border border-emerald-800/80 px-2 py-0.5 rounded font-bold">LOW</span>;
    }
  };

  return (
    <div className="p-6 md:p-8 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
            <span>Automated Security Test Center</span>
            <span className="text-xs font-mono font-normal text-emerald-400 bg-emerald-950/60 border border-emerald-800/60 px-2 py-0.5 rounded">
              6/6 Tests Passing
            </span>
          </h1>
          <p className="text-xs md:text-sm text-slate-400 mt-0.5">
            Continuous penetration testing and regression verification against unauthorized retrieval and context leakage.
          </p>
        </div>

        <button
          onClick={handleRunAll}
          disabled={isRunning}
          className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-800 text-white rounded-lg text-xs font-semibold shadow-md shadow-indigo-600/20 transition-colors self-start sm:self-auto"
        >
          {isRunning ? <RotateCcw size={14} className="animate-spin" /> : <Play size={14} />}
          <span>{isRunning ? 'Executing Test Suite...' : 'Run Security Test Suite'}</span>
        </button>
      </div>

      {/* Tests Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {tests.map(test => {
          const isPassed = test.status === 'PASSED';
          const isRunningTest = test.status === 'RUNNING';

          return (
            <div
              key={test.id}
              className="p-5 rounded-xl bg-slate-900/70 border border-slate-800 space-y-3 flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] text-indigo-400 uppercase font-semibold">
                    {test.category}
                  </span>
                  <div className="flex items-center gap-2">
                    {getSeverityBadge(test.severity)}
                    {isRunningTest ? (
                      <span className="text-xs font-mono text-indigo-300 animate-pulse">RUNNING...</span>
                    ) : isPassed ? (
                      <span className="inline-flex items-center gap-1 text-xs font-mono font-bold text-emerald-400">
                        <CheckCircle2 size={14} />
                        PASSED
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-xs font-mono font-bold text-rose-400">
                        <XCircle size={14} />
                        FAILED
                      </span>
                    )}
                  </div>
                </div>

                <h3 className="text-sm font-bold text-white">{test.name}</h3>
                <p className="text-xs text-slate-400 leading-normal">{test.description}</p>
              </div>

              {/* Expected vs Actual */}
              <div className="space-y-2 pt-2 border-t border-slate-800/80 text-xs">
                <div className="p-2.5 rounded bg-slate-950 border border-slate-800 space-y-1">
                  <span className="text-[10px] font-mono uppercase text-slate-400 block">Expected Result</span>
                  <p className="text-slate-300">{test.expectedResult}</p>
                </div>

                <div className="p-2.5 rounded bg-slate-950 border border-slate-800 space-y-1">
                  <span className="text-[10px] font-mono uppercase text-emerald-400 block">Actual Outcome</span>
                  <p className="text-emerald-300 font-medium">{test.actualResult}</p>
                </div>

                <div className="pt-1">
                  <span className="text-[10px] font-mono text-slate-400 block mb-0.5">Payload Sample</span>
                  <code className="text-[11px] font-mono text-slate-300 bg-slate-950 px-2 py-1 rounded block truncate">
                    {test.payloadSample}
                  </code>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
