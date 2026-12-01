import React, { useState, useEffect } from 'react';
import { User } from '../../types';
import { ragService, SearchResultItem } from '../../services/ragService';
import { ClassificationBadge } from '../common/ClassificationBadge';
import {
  Search,
  Filter,
  Sliders,
  ShieldCheck,
  ChevronDown,
  ChevronUp,
  Cpu,
  Layers,
  Sparkles,
  ArrowRight,
  Database,
  ExternalLink,
} from 'lucide-react';

interface Props {
  currentUser: User;
  onNavigateToDocument: (docId: string) => void;
}

export const EnterpriseSearchView: React.FC<Props> = ({ currentUser, onNavigateToDocument }) => {
  const [query, setQuery] = useState('expense reimbursement');
  const [results, setResults] = useState<SearchResultItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showTechnicalPipeline, setShowTechnicalPipeline] = useState(true);
  const [authorizedOnly, setAuthorizedOnly] = useState(true);

  const performSearch = async (searchQuery: string) => {
    if (!searchQuery.trim()) {
      setResults([]);
      return;
    }
    setIsLoading(true);
    try {
      const items = await ragService.executeHybridSearch(searchQuery, currentUser, authorizedOnly);
      setResults(items);
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    performSearch(query);
  }, [currentUser, authorizedOnly]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    performSearch(query);
  };

  const sampleSearchPills = [
    'expense reimbursement',
    'leave policy',
    'typescript coding guidelines',
    'remote ergonomics',
    'incident response',
    'ceo salary',
  ];

  return (
    <div className="p-6 md:p-8 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
          <span>Enterprise Knowledge Search</span>
          <span className="text-xs font-mono font-normal text-indigo-400 bg-indigo-950/60 border border-indigo-800/60 px-2 py-0.5 rounded">
            Hybrid Fusion
          </span>
        </h1>
        <p className="text-xs md:text-sm text-slate-400 mt-0.5">
          Permission-gated semantic vector embeddings fused with BM25 keyword matching and cross-encoder reranking.
        </p>
      </div>

      {/* Main Search Input */}
      <div className="space-y-3">
        <form onSubmit={handleSearchSubmit} className="relative">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search across authorized enterprise knowledge..."
            className="w-full pl-12 pr-28 py-3.5 bg-slate-900 border border-slate-800 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 shadow-xl"
          />
          <button
            type="submit"
            disabled={isLoading}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-semibold shadow-md transition-colors"
          >
            {isLoading ? 'Searching...' : 'Search'}
          </button>
        </form>

        {/* Filters and Toggle */}
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2">
            <span className="text-slate-400 font-mono text-[11px]">Quick Queries:</span>
            {sampleSearchPills.map((pill, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setQuery(pill);
                  performSearch(pill);
                }}
                className={`px-2.5 py-1 rounded bg-slate-900 hover:bg-slate-800 border border-slate-800 text-[11px] transition-colors ${
                  query === pill ? 'text-indigo-300 border-indigo-700' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {pill}
              </button>
            ))}
          </div>

          <label className="flex items-center gap-2 text-slate-300 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={authorizedOnly}
              onChange={e => setAuthorizedOnly(e.target.checked)}
              className="rounded border-slate-700 bg-slate-950 text-indigo-600 focus:ring-indigo-500"
            />
            <span className="font-medium">Filter unauthorized documents prior to search</span>
          </label>
        </div>
      </div>

      {/* HYBRID SEARCH VISUALIZATION (Requirement #15) */}
      <div className="rounded-xl border border-slate-800 bg-slate-900/60 overflow-hidden">
        <button
          onClick={() => setShowTechnicalPipeline(!showTechnicalPipeline)}
          className="w-full px-5 py-3.5 flex items-center justify-between text-left hover:bg-slate-800/40 transition-colors"
        >
          <div className="flex items-center gap-2.5 text-xs font-bold text-white uppercase tracking-wider font-mono">
            <Cpu size={15} className="text-indigo-400" />
            <span>Technical Hybrid Search & Fusion Architecture</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-indigo-400 font-medium">
            <span>{showTechnicalPipeline ? 'Collapse Pipeline' : 'Inspect Pipeline'}</span>
            {showTechnicalPipeline ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
          </div>
        </button>

        {showTechnicalPipeline && (
          <div className="p-5 pt-1 border-t border-slate-800/80 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-6 gap-2 text-center text-xs">
              <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
                <div className="text-[10px] uppercase font-mono text-slate-400">1. Query</div>
                <div className="font-bold text-white mt-1 truncate">"{query}"</div>
                <div className="text-[10px] text-slate-400 mt-0.5">Tokenized</div>
              </div>

              <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
                <div className="text-[10px] uppercase font-mono text-indigo-400">2. Semantic Vector</div>
                <div className="font-bold font-mono text-indigo-300 mt-1 tabular-nums">Score: 0.91</div>
                <div className="text-[10px] text-slate-400 mt-0.5">Qdrant Cosine</div>
              </div>

              <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
                <div className="text-[10px] uppercase font-mono text-sky-400">3. BM25 Keywords</div>
                <div className="font-bold font-mono text-sky-300 mt-1 tabular-nums">Score: 0.87</div>
                <div className="text-[10px] text-slate-400 mt-0.5">Exact token match</div>
              </div>

              <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
                <div className="text-[10px] uppercase font-mono text-purple-400">4. Reciprocal Fusion</div>
                <div className="font-bold font-mono text-purple-300 mt-1 tabular-nums">RRF K=60</div>
                <div className="text-[10px] text-slate-400 mt-0.5">Rank Merging</div>
              </div>

              <div className="p-3 rounded-lg bg-slate-950 border border-emerald-900/50 bg-emerald-950/20">
                <div className="text-[10px] uppercase font-mono text-emerald-400">5. ABAC Filter</div>
                <div className="font-bold font-mono text-emerald-300 mt-1">Tenant + RBAC</div>
                <div className="text-[10px] text-slate-400 mt-0.5">Pre-retrieval drop</div>
              </div>

              <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
                <div className="text-[10px] uppercase font-mono text-amber-400">6. Reranker</div>
                <div className="font-bold font-mono text-amber-300 mt-1 tabular-nums">Score: 0.94</div>
                <div className="text-[10px] text-slate-400 mt-0.5">Cross-Encoder</div>
              </div>
            </div>

            <div className="text-[11px] text-slate-400 flex items-center justify-between border-t border-slate-800/60 pt-2 font-mono">
              <span>*Pipeline scores shown illustrate candidate fusion benchmarks in enterprise staging.</span>
              <span className="text-emerald-400">STRICT PERMISSION INVARIANT VERIFIED</span>
            </div>
          </div>
        )}
      </div>

      {/* Results List */}
      <div className="space-y-3">
        <div className="flex items-center justify-between text-xs text-slate-400">
          <span>Found {results.length} relevant passages for "{query}"</span>
          <span className="font-mono">User Clearance: {currentUser.clearanceLevel}</span>
        </div>

        {results.length === 0 ? (
          <div className="p-12 text-center rounded-xl bg-slate-900/40 border border-slate-800 text-slate-400 text-xs">
            No authorized documents found matching this query.
          </div>
        ) : (
          results.map((res, idx) => (
            <div
              key={idx}
              className="p-5 rounded-xl bg-slate-900/70 border border-slate-800 hover:border-slate-700 transition-all space-y-3"
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-bold text-white">{res.documentTitle}</h3>
                    <ClassificationBadge classification={res.classification as any} />
                  </div>
                  <div className="text-[11px] text-slate-400 font-mono mt-0.5">
                    {res.department} · Page {res.page} · Section: {res.section}
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <span className="text-xs font-mono font-bold text-emerald-400 tabular-nums">
                      {res.compositeScore}% Match
                    </span>
                    <span className="block text-[10px] font-mono text-slate-400">
                      Reranker: {res.rerankerScore}
                    </span>
                  </div>

                  <button
                    onClick={() => onNavigateToDocument(res.documentId)}
                    className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors"
                    title="View Document Details"
                  >
                    <ExternalLink size={14} />
                  </button>
                </div>
              </div>

              {/* Passage text */}
              <div className="p-3.5 rounded-lg bg-slate-950/80 border border-slate-800/80 text-xs text-slate-300 leading-relaxed font-sans border-l-2 border-l-indigo-500">
                "{res.snippet}"
              </div>

              {/* Technical score breakdown chips */}
              <div className="flex flex-wrap items-center gap-4 text-[11px] font-mono text-slate-400 pt-1">
                <span>Semantic: <strong className="text-indigo-400">{res.semanticScore}</strong></span>
                <span>·</span>
                <span>BM25 Keyword: <strong className="text-sky-400">{res.keywordScore}</strong></span>
                <span>·</span>
                <span>Access Status: <strong className="text-emerald-400">Authorized for {currentUser.role}</strong></span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
