import React from 'react';
import { Citation } from '../../types';
import { X, FileText, ShieldCheck, Lock, ExternalLink, Calendar, Hash } from 'lucide-react';
import { ClassificationBadge } from '../common/ClassificationBadge';

interface Props {
  citation: Citation | null;
  onClose: () => void;
  onViewDocument?: (docId: string) => void;
}

export const CitationDrawer: React.FC<Props> = ({ citation, onClose, onViewDocument }) => {
  if (!citation) return null;

  return (
    <div className="fixed inset-y-0 right-0 w-full sm:w-96 bg-slate-900 border-l border-slate-800 shadow-2xl z-50 flex flex-col transform transition-transform duration-200">
      {/* Header */}
      <div className="h-14 px-4 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <FileText size={16} className="text-indigo-400" />
          <span className="text-xs font-bold text-white uppercase tracking-wider">
            Source Citation Details
          </span>
        </div>
        <button
          onClick={onClose}
          className="p-1 rounded text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          title="Close panel"
        >
          <X size={16} />
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-5 space-y-5">
        {/* Document Title & Badge */}
        <div className="space-y-2">
          <div className="text-sm font-bold text-white leading-snug">
            {citation.documentTitle}
          </div>
          <div className="flex items-center gap-2 text-xs">
            <ClassificationBadge classification={citation.classification} />
            <span className="text-slate-600">·</span>
            <span className="text-slate-400 font-mono text-[11px]">{citation.filename}</span>
          </div>
        </div>

        {/* Location Metadata */}
        <div className="grid grid-cols-2 gap-2 p-3 rounded-lg bg-slate-950/60 border border-slate-800">
          <div className="space-y-0.5">
            <span className="text-[10px] text-slate-400 uppercase font-mono">Location</span>
            <div className="text-xs font-semibold text-slate-200 flex items-center gap-1">
              <Hash size={12} className="text-indigo-400" />
              <span>Page {citation.page}</span>
            </div>
          </div>
          <div className="space-y-0.5">
            <span className="text-[10px] text-slate-400 uppercase font-mono">Relevance Score</span>
            <div className="text-xs font-semibold text-emerald-400 font-mono">
              {citation.relevanceScore}% match
            </div>
          </div>
        </div>

        {/* Section Title */}
        <div className="space-y-1">
          <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
            Document Section
          </span>
          <div className="p-2.5 rounded-lg bg-slate-950/40 border border-slate-800/80 text-xs font-medium text-indigo-300">
            {citation.section}
          </div>
        </div>

        {/* Relevant Text Passage */}
        <div className="space-y-1.5">
          <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
            Verified Retrieved Passage
          </span>
          <div className="p-3.5 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-300 leading-relaxed font-sans border-l-2 border-l-indigo-500">
            "{citation.snippet}"
          </div>
        </div>

        {/* Access & Authorization Status */}
        <div className="p-3.5 rounded-lg bg-emerald-950/20 border border-emerald-900/40 space-y-1.5">
          <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400">
            <ShieldCheck size={14} className="text-emerald-400" />
            <span>Authorization Perimeter: Verified</span>
          </div>
          <p className="text-[11px] text-slate-400 leading-normal">
            Your identity has valid RBAC read entitlement for this document. Embedding vector matched inside authorized tenant partition.
          </p>
        </div>
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-slate-800 bg-slate-950/60 flex items-center justify-between">
        <span className="text-[10px] font-mono text-slate-400">
          ID: {citation.documentId}
        </span>
        {onViewDocument && (
          <button
            onClick={() => {
              onViewDocument(citation.documentId);
              onClose();
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-white rounded text-xs font-medium transition-colors"
          >
            <span>View Full Document</span>
            <ExternalLink size={12} />
          </button>
        )}
      </div>
    </div>
  );
};
