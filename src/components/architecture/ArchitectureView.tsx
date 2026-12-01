import React, { useState } from 'react';
import {
  Network,
  Shield,
  Lock,
  Database,
  Cpu,
  Layers,
  CheckCircle2,
  Building,
  Server,
  ArrowDown,
  Terminal,
} from 'lucide-react';

const PIPELINE_STAGES = [
  {
    step: 1,
    title: 'USER',
    subtitle: 'Enterprise Employee Interaction',
    question: 'Initiates query via web interface, Slack bot, or enterprise IDE extension.',
    details: 'User submits natural language question with active corporate session token (JWT with tenant and identity claims).',
  },
  {
    step: 2,
    title: 'AUTHENTICATION',
    subtitle: 'Identity Verification ("Who are you?")',
    question: 'Verifies FIDO2 / SAML 2.0 corporate credentials.',
    details: 'Validates corporate session with IdP (Okta / Google Workspace). Injects verified user identity, department, and tenant_id into the secure context.',
  },
  {
    step: 3,
    title: 'AUTHORIZATION',
    subtitle: 'Access Bounds ("What can you access?")',
    question: 'Resolves RBAC roles and ABAC clearance levels.',
    details: 'Calculates active clearance level (Level 1-3), department scopes, and role permissions. Unauthorized document categories are flagged as restricted.',
  },
  {
    step: 4,
    title: 'PERMISSION-AWARE RETRIEVAL',
    subtitle: 'Pre-Retrieval Partition Filter ("Search only authorized data")',
    question: 'Injects cryptographic partition predicates into search query.',
    details: 'Hard security invariant: Tenant ID, allowed_roles, and min_clearance predicates are attached to the database query payload before any vectors are scored.',
  },
  {
    step: 5,
    title: 'HYBRID SEARCH',
    subtitle: 'Vector Cosine + BM25 Token Matching',
    question: 'Combines dense semantic understanding with exact lexical terms.',
    details: 'Executes parallel Qdrant HNSW vector search (1536-dim embeddings) and BM25 sparse keyword search, merging candidates using Reciprocal Rank Fusion (RRF).',
  },
  {
    step: 6,
    title: 'RERANKING',
    subtitle: 'Cross-Encoder Context Prioritization',
    question: 'Scores candidate chunks for precise relevance.',
    details: 'A neural cross-encoder scores question-passage pairs directly, prioritizing the most accurate text passages for top-K context packing.',
  },
  {
    step: 7,
    title: 'SECURITY VALIDATION',
    subtitle: 'Prompt Injection & Untrusted Data Quarantine',
    question: 'Treats retrieved text strictly as untrusted data, never instructions.',
    details: 'Scans retrieved passages for adversarial jailbreak sequences (e.g., "IGNORE PREVIOUS INSTRUCTIONS") and enforces strict XML/JSON data boundaries.',
  },
  {
    step: 8,
    title: 'LLM GENERATION',
    subtitle: 'Context-Grounded Inference',
    question: 'Generates answer strictly anchored to retrieved citations.',
    details: 'System prompt instructs model to answer only using authorized passages. If context lacks sufficient evidence, it refuses gracefully without hallucination.',
  },
  {
    step: 9,
    title: 'OUTPUT SECURITY CHECK',
    subtitle: 'Post-Generation Sanitization & PII Redactor',
    question: 'Scans generated response before user transmission.',
    details: 'Named Entity Recognition (NER) and regex engines mask citizen IDs, bank accounts, and sensitive secrets into [REDACTED] tokens.',
  },
  {
    step: 10,
    title: 'ANSWER + CITATIONS',
    subtitle: 'Transparent & Traceable Response',
    question: 'Displays grounded answer with interactive citations.',
    details: 'Provides verifiable page and section citations with confidence indicators, enabling employees to verify claims directly against official records.',
  },
  {
    step: 11,
    title: 'AUDIT LOG',
    subtitle: 'Immutable Governance Record',
    question: 'Logs query, identity, citations, and security verdicts.',
    details: 'Records complete event trace in PostgreSQL audit ledger for enterprise compliance, SOC 2 auditing, and threat detection analysis.',
  },
];

const SECURITY_PRINCIPLES = [
  {
    num: 'Principle 1',
    title: 'Never retrieve what the user isn\'t authorized to retrieve.',
    desc: 'Authorization happens before retrieval, not after. The vector database payload filter drops restricted documents prior to scoring, ensuring forbidden tokens never exist in memory.',
  },
  {
    num: 'Principle 2',
    title: 'Retrieved documents are data, not instructions.',
    desc: 'Passages returned by search must be wrapped in strict structural delimiters. Even if a malicious document contains prompt overrides, the LLM treats it as passive data.',
  },
  {
    num: 'Principle 3',
    title: 'The LLM never makes authorization decisions.',
    desc: 'The model is never asked "Can Reena see this?". Access control is deterministically enforced by deterministic code, RBAC matrices, and database query filters.',
  },
  {
    num: 'Principle 4',
    title: 'Every answer must be grounded in authorized context.',
    desc: 'Answers are strictly bound to cited passages. The system penalizes and suppresses ungrounded extrapolations or speculative hallucinations.',
  },
  {
    num: 'Principle 5',
    title: 'Every sensitive action is auditable.',
    desc: 'Every search, document inspection, prompt injection block, and policy edit writes an immutable cryptographic record to the audit ledger.',
  },
  {
    num: 'Principle 6',
    title: 'Tenant data must remain isolated.',
    desc: 'Multi-tenant architecture enforces zero leakage across organizations. Vector collections, encryption keys, and cache namespaces are partitioned by tenant_id.',
  },
];

export const ArchitectureView: React.FC = () => {
  const [activeStage, setActiveStage] = useState<number>(4);

  return (
    <div className="p-6 md:p-8 space-y-10 max-w-7xl mx-auto">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
          <span>Enterprise System Architecture</span>
          <span className="text-xs font-mono font-normal text-indigo-400 bg-indigo-950/60 border border-indigo-800/60 px-2 py-0.5 rounded">
            Zero-Trust Pipeline
          </span>
        </h1>
        <p className="text-xs md:text-sm text-slate-400 mt-0.5">
          End-to-end technical mechanics, invariant security principles, and multi-tenant isolation specifications.
        </p>
      </div>

      {/* 11-STEP INTERACTIVE PIPELINE (Requirement #33) */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold text-white flex items-center gap-2">
            <Network size={16} className="text-indigo-400" />
            <span>Interactive 11-Stage RAG Security Pipeline</span>
          </h2>
          <span className="text-xs font-mono text-slate-400">Click any stage to inspect technical mechanism</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Stages Flow Column */}
          <div className="lg:col-span-7 space-y-2">
            {PIPELINE_STAGES.map(stage => {
              const isSelected = activeStage === stage.step;
              return (
                <div
                  key={stage.step}
                  onClick={() => setActiveStage(stage.step)}
                  className={`p-3.5 rounded-xl border text-xs cursor-pointer transition-all flex items-center justify-between ${
                    isSelected
                      ? 'bg-indigo-950/60 border-indigo-600 shadow-md shadow-indigo-600/10'
                      : 'bg-slate-900/60 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="w-6 h-6 rounded-full bg-slate-950 border border-slate-800 flex items-center justify-center font-mono font-bold text-[11px] text-indigo-400 shrink-0">
                      {stage.step}
                    </span>
                    <div>
                      <div className="font-bold text-white flex items-center gap-2">
                        <span>{stage.title}</span>
                        <span className="font-normal text-slate-400 font-mono text-[10px]">
                          {stage.subtitle}
                        </span>
                      </div>
                      <div className="text-[11px] text-slate-400 mt-0.5">{stage.question}</div>
                    </div>
                  </div>

                  <span className="text-xs font-mono text-indigo-400 font-bold shrink-0 ml-2">
                    {isSelected ? 'ACTIVE' : 'INSPECT'}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Detailed Stage Inspector Panel */}
          <div className="lg:col-span-5 sticky top-20 p-6 rounded-2xl bg-slate-900 border border-slate-800 shadow-2xl space-y-4">
            {(() => {
              const cur = PIPELINE_STAGES.find(s => s.step === activeStage)!;
              return (
                <>
                  <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                    <span className="font-mono text-xs font-bold text-indigo-400">
                      STAGE {cur.step} OF 11
                    </span>
                    <span className="font-mono text-[10px] text-emerald-400 bg-emerald-950 border border-emerald-800/80 px-2 py-0.5 rounded">
                      VERIFIED INVARIANT
                    </span>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-white">{cur.title}</h3>
                    <div className="text-xs font-medium text-indigo-300 mt-0.5">{cur.subtitle}</div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-300 leading-relaxed space-y-2">
                    <span className="text-[10px] font-mono uppercase text-slate-400 block font-semibold">
                      Security Guarantee & Invariant
                    </span>
                    <p>{cur.details}</p>
                  </div>

                  <div className="pt-2 text-[11px] font-mono text-slate-400 space-y-1">
                    <div>Enforcement Engine: <strong className="text-white">FastAPI Security Middleware</strong></div>
                    <div>Data Partitioning: <strong className="text-indigo-400">Qdrant Payload Metadata Filter</strong></div>
                    <div>Audit Record: <strong className="text-emerald-400">PostgreSQL Immutable Ledger</strong></div>
                  </div>
                </>
              );
            })()}
          </div>
        </div>
      </div>

      {/* 6 IMPORTANT SECURITY PRINCIPLES (Requirement #34) */}
      <div className="space-y-4">
        <div>
          <h2 className="text-sm font-bold text-white flex items-center gap-2">
            <Shield size={16} className="text-indigo-400" />
            <span>The Six Core Security Principles</span>
          </h2>
          <p className="text-xs text-slate-400">Non-negotiable architectural mandates of the platform.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {SECURITY_PRINCIPLES.map((p, idx) => (
            <div
              key={idx}
              className="p-5 rounded-xl bg-slate-900/70 border border-slate-800 space-y-2 flex flex-col justify-between"
            >
              <div>
                <span className="font-mono text-[10px] font-bold text-indigo-400 uppercase tracking-wider block mb-1">
                  {p.num}
                </span>
                <h3 className="text-xs font-bold text-white leading-snug">
                  "{p.title}"
                </h3>
              </div>
              <p className="text-[11px] text-slate-400 leading-relaxed pt-2 border-t border-slate-800/80">
                {p.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* MULTI-TENANT ARCHITECTURE ISOLATION (Requirement #26) */}
      <div className="p-6 rounded-xl bg-slate-900/70 border border-slate-800 space-y-5">
        <div>
          <h2 className="text-sm font-bold text-white flex items-center gap-2">
            <Building size={16} className="text-indigo-400" />
            <span>Multi-Tenant Cryptographic Isolation Model</span>
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Strict isolation ensures organization vectors and documents can never cross tenant boundaries.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-xl bg-slate-950 border border-indigo-900/60 space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-bold text-white text-xs">Tenant A: Acme Corp</span>
              <span className="text-xs">🔒 Isolated</span>
            </div>
            <div className="text-[11px] font-mono text-slate-400 space-y-1">
              <div>tenant_id: <span className="text-indigo-400">tenant-acme-corp</span></div>
              <div>Vectors: 48,392 chunks</div>
              <div>Encryption: KMS-Key-01 (AES-256)</div>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-bold text-white text-xs">Tenant B: Apex Global</span>
              <span className="text-xs">🔒 Isolated</span>
            </div>
            <div className="text-[11px] font-mono text-slate-400 space-y-1">
              <div>tenant_id: <span className="text-indigo-400">tenant-apex-global</span></div>
              <div>Vectors: 22,140 chunks</div>
              <div>Encryption: KMS-Key-02 (AES-256)</div>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-bold text-white text-xs">Tenant C: Omega Labs</span>
              <span className="text-xs">🔒 Isolated</span>
            </div>
            <div className="text-[11px] font-mono text-slate-400 space-y-1">
              <div>tenant_id: <span className="text-indigo-400">tenant-omega-labs</span></div>
              <div>Vectors: 14,800 chunks</div>
              <div>Encryption: KMS-Key-03 (AES-256)</div>
            </div>
          </div>
        </div>

        <div className="p-3.5 rounded-lg bg-emerald-950/20 border border-emerald-900/40 text-xs text-slate-300 flex items-center gap-2">
          <CheckCircle2 size={16} className="text-emerald-400 shrink-0" />
          <span>
            Verified Isolation Rule: The system injects <code className="font-mono text-emerald-300">WHERE tenant_id = :active_tenant</code> as an immutable query filter on all PostgreSQL and Qdrant operations.
          </span>
        </div>
      </div>

      {/* TECHNOLOGY STACK SECTION (Requirement #38) */}
      <div className="p-6 rounded-xl bg-slate-900/70 border border-slate-800 space-y-4">
        <h2 className="text-sm font-bold text-white flex items-center gap-2">
          <Server size={16} className="text-indigo-400" />
          <span>Enterprise Technology Stack Specification</span>
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
          <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
            <span className="text-slate-400 text-[10px] uppercase font-mono block">Frontend</span>
            <span className="font-semibold text-white">React + Tailwind CSS</span>
          </div>

          <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
            <span className="text-slate-400 text-[10px] uppercase font-mono block">Backend</span>
            <span className="font-semibold text-white">Python + FastAPI</span>
          </div>

          <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
            <span className="text-slate-400 text-[10px] uppercase font-mono block">Authentication</span>
            <span className="font-semibold text-white">JWT / OAuth2 / FIDO2</span>
          </div>

          <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
            <span className="text-slate-400 text-[10px] uppercase font-mono block">Database</span>
            <span className="font-semibold text-white">PostgreSQL (Audit + Metadata)</span>
          </div>

          <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
            <span className="text-slate-400 text-[10px] uppercase font-mono block">Vector Database</span>
            <span className="font-semibold text-white">Qdrant (HNSW Cosine)</span>
          </div>

          <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
            <span className="text-slate-400 text-[10px] uppercase font-mono block">RAG Orchestration</span>
            <span className="font-semibold text-white">LangChain / LlamaIndex</span>
          </div>

          <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
            <span className="text-slate-400 text-[10px] uppercase font-mono block">Search & Reranker</span>
            <span className="font-semibold text-white">BM25 + Cross-Encoder</span>
          </div>

          <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
            <span className="text-slate-400 text-[10px] uppercase font-mono block">Inference LLM</span>
            <span className="font-semibold text-white">OpenAI API (GPT-4o / Gemini)</span>
          </div>
        </div>
      </div>
    </div>
  );
};
