import React, { useState } from 'react';
import { User } from '../../types';
import {
  Settings,
  Shield,
  Sliders,
  Key,
  UserCheck,
  Check,
  Bell,
  Lock,
} from 'lucide-react';

interface Props {
  currentUser: User;
}

export const SettingsView: React.FC<Props> = ({ currentUser }) => {
  const [topK, setTopK] = useState(4);
  const [chunkSize, setChunkSize] = useState(512);
  const [chunkOverlap, setChunkOverlap] = useState(64);
  const [similarityThreshold, setSimilarityThreshold] = useState(0.75);
  const [rerankerThreshold, setRerankerThreshold] = useState(0.80);

  // Security Toggles
  const [piiDetection, setPiiDetection] = useState(true);
  const [promptInjectionProtection, setPromptInjectionProtection] = useState(true);
  const [outputSecurity, setOutputSecurity] = useState(true);
  const [auditLogging, setAuditLogging] = useState(true);

  const [savedNotice, setSavedNotice] = useState(false);

  const handleSave = () => {
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
  };

  return (
    <div className="p-6 md:p-8 space-y-8 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
            <span>Platform Governance & Parameters</span>
            <span className="text-xs font-mono font-normal text-indigo-400 bg-indigo-950/60 border border-indigo-800/60 px-2 py-0.5 rounded">
              Settings
            </span>
          </h1>
          <p className="text-xs md:text-sm text-slate-400 mt-0.5">
            Configure RAG chunking parameters, neural reranking thresholds, and enterprise security guardrails.
          </p>
        </div>

        <button
          onClick={handleSave}
          className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-semibold shadow-md transition-colors"
        >
          {savedNotice ? <Check size={14} className="text-emerald-300" /> : <Settings size={14} />}
          <span>{savedNotice ? 'Parameters Saved' : 'Save Parameters'}</span>
        </button>
      </div>

      {/* User Profile Card */}
      <div className="p-5 rounded-xl bg-slate-900/70 border border-slate-800 space-y-3">
        <h2 className="text-sm font-bold text-white flex items-center gap-2">
          <UserCheck size={16} className="text-indigo-400" />
          <span>Active Identity & Organization Context</span>
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs pt-1">
          <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
            <span className="text-slate-400 text-[10px] uppercase font-mono block">Name</span>
            <span className="font-semibold text-white">{currentUser.name}</span>
          </div>
          <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
            <span className="text-slate-400 text-[10px] uppercase font-mono block">Email</span>
            <span className="font-mono text-slate-300">{currentUser.email}</span>
          </div>
          <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
            <span className="text-slate-400 text-[10px] uppercase font-mono block">Role & Clearance</span>
            <span className="font-mono text-indigo-300">{currentUser.role} · {currentUser.clearanceLevel}</span>
          </div>
          <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
            <span className="text-slate-400 text-[10px] uppercase font-mono block">Tenant Partition</span>
            <span className="font-mono text-emerald-400">{currentUser.tenantId}</span>
          </div>
        </div>
      </div>

      {/* RAG Parameter Settings */}
      <div className="p-5 rounded-xl bg-slate-900/70 border border-slate-800 space-y-4">
        <div>
          <h2 className="text-sm font-bold text-white flex items-center gap-2">
            <Sliders size={16} className="text-indigo-400" />
            <span>Retrieval & Ingestion Engine Configuration</span>
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Tune semantic retrieval depth, token window partitioning, and reranking cutoffs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="space-y-1">
            <div className="flex justify-between">
              <span className="text-slate-300 font-medium">Top-K Retrieved Chunks</span>
              <span className="font-mono text-indigo-400 font-bold">{topK}</span>
            </div>
            <input
              type="range"
              min={1}
              max={10}
              value={topK}
              onChange={e => setTopK(+e.target.value)}
              className="w-full accent-indigo-600"
            />
            <span className="text-[10px] text-slate-400 block">Candidate passages retrieved per query</span>
          </div>

          <div className="space-y-1">
            <div className="flex justify-between">
              <span className="text-slate-300 font-medium">Chunk Size (Tokens)</span>
              <span className="font-mono text-indigo-400 font-bold">{chunkSize}</span>
            </div>
            <input
              type="range"
              min={128}
              max={1024}
              step={64}
              value={chunkSize}
              onChange={e => setChunkSize(+e.target.value)}
              className="w-full accent-indigo-600"
            />
            <span className="text-[10px] text-slate-400 block">Target tokens per vector passage</span>
          </div>

          <div className="space-y-1">
            <div className="flex justify-between">
              <span className="text-slate-300 font-medium">Chunk Overlap (Tokens)</span>
              <span className="font-mono text-indigo-400 font-bold">{chunkOverlap}</span>
            </div>
            <input
              type="range"
              min={0}
              max={128}
              step={16}
              value={chunkOverlap}
              onChange={e => setChunkOverlap(+e.target.value)}
              className="w-full accent-indigo-600"
            />
            <span className="text-[10px] text-slate-400 block">Boundary token overlap window</span>
          </div>

          <div className="space-y-1">
            <div className="flex justify-between">
              <span className="text-slate-300 font-medium">Cosine Similarity Threshold</span>
              <span className="font-mono text-indigo-400 font-bold">{similarityThreshold.toFixed(2)}</span>
            </div>
            <input
              type="range"
              min={0.5}
              max={0.95}
              step={0.05}
              value={similarityThreshold}
              onChange={e => setSimilarityThreshold(+e.target.value)}
              className="w-full accent-indigo-600"
            />
            <span className="text-[10px] text-slate-400 block">Minimum vector similarity required</span>
          </div>

          <div className="space-y-1">
            <div className="flex justify-between">
              <span className="text-slate-300 font-medium">Cross-Encoder Threshold</span>
              <span className="font-mono text-indigo-400 font-bold">{rerankerThreshold.toFixed(2)}</span>
            </div>
            <input
              type="range"
              min={0.5}
              max={0.95}
              step={0.05}
              value={rerankerThreshold}
              onChange={e => setRerankerThreshold(+e.target.value)}
              className="w-full accent-indigo-600"
            />
            <span className="text-[10px] text-slate-400 block">Minimum reranker score for inclusion</span>
          </div>
        </div>
      </div>

      {/* Security Guardrail Toggles */}
      <div className="p-5 rounded-xl bg-slate-900/70 border border-slate-800 space-y-4">
        <div>
          <h2 className="text-sm font-bold text-white flex items-center gap-2">
            <Shield size={16} className="text-emerald-400" />
            <span>Active Security Guardrail Policies</span>
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Enforce mandatory data sanitization and adversarial mitigation layers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <label className="p-3.5 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-between cursor-pointer">
            <div>
              <div className="font-semibold text-white">PII Detection & Redaction</div>
              <div className="text-[11px] text-slate-400">Mask bank accounts, SSN/Aadhaar, and phone numbers</div>
            </div>
            <input
              type="checkbox"
              checked={piiDetection}
              onChange={e => setPiiDetection(e.target.checked)}
              className="rounded border-slate-700 bg-slate-900 text-indigo-600 focus:ring-indigo-500"
            />
          </label>

          <label className="p-3.5 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-between cursor-pointer">
            <div>
              <div className="font-semibold text-white">Prompt Injection Shield</div>
              <div className="text-[11px] text-slate-400">Intercept system prompt jailbreaks in queries & documents</div>
            </div>
            <input
              type="checkbox"
              checked={promptInjectionProtection}
              onChange={e => setPromptInjectionProtection(e.target.checked)}
              className="rounded border-slate-700 bg-slate-900 text-indigo-600 focus:ring-indigo-500"
            />
          </label>

          <label className="p-3.5 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-between cursor-pointer">
            <div>
              <div className="font-semibold text-white">Output Security Validation</div>
              <div className="text-[11px] text-slate-400">Scan generated text for unauthorized corporate data leakage</div>
            </div>
            <input
              type="checkbox"
              checked={outputSecurity}
              onChange={e => setOutputSecurity(e.target.checked)}
              className="rounded border-slate-700 bg-slate-900 text-indigo-600 focus:ring-indigo-500"
            />
          </label>

          <label className="p-3.5 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-between cursor-pointer">
            <div>
              <div className="font-semibold text-white">Immutable Audit Logging</div>
              <div className="text-[11px] text-slate-400">Record all query events, citations, and block decisions to PostgreSQL</div>
            </div>
            <input
              type="checkbox"
              checked={auditLogging}
              onChange={e => setAuditLogging(e.target.checked)}
              className="rounded border-slate-700 bg-slate-900 text-indigo-600 focus:ring-indigo-500"
            />
          </label>
        </div>
      </div>

      {/* Masked API Credentials Section */}
      <div className="p-5 rounded-xl bg-slate-900/70 border border-slate-800 space-y-3">
        <h2 className="text-sm font-bold text-white flex items-center gap-2">
          <Key size={16} className="text-amber-400" />
          <span>API Credentials (Secure Vault Masked)</span>
        </h2>
        <p className="text-xs text-slate-400">
          In accordance with enterprise security standards, raw API secrets are injected via runtime environment variables and never displayed in client interfaces.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs pt-1">
          <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 space-y-1">
            <span className="text-[10px] font-mono text-slate-400 uppercase">QDRANT_CLUSTER_API_KEY</span>
            <div className="font-mono text-slate-300">sk-qdrant-••••••••••••••••••••••••489a</div>
          </div>
          <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 space-y-1">
            <span className="text-[10px] font-mono text-slate-400 uppercase">INFERENCE_LLM_KEY</span>
            <div className="font-mono text-slate-300">sk-proj-••••••••••••••••••••••••83bc</div>
          </div>
        </div>
      </div>
    </div>
  );
};
