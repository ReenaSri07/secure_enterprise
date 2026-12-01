import React, { useState, useEffect } from 'react';
import { User, EnterpriseDocument, Department, DocumentClassification } from '../../types';
import { documentService } from '../../services/documentService';
import { permissionService } from '../../services/permissionService';
import { ClassificationBadge } from '../common/ClassificationBadge';
import { DocumentDetailModal } from './DocumentDetailModal';
import { UploadModal } from './UploadModal';
import {
  FileText,
  Search,
  Filter,
  Plus,
  ShieldCheck,
  Lock,
  Eye,
  SlidersHorizontal,
  Layers,
  Calendar,
} from 'lucide-react';

interface Props {
  currentUser: User;
  selectedDocId?: string | null;
  onClearSelectedDoc?: () => void;
}

export const DocumentsView: React.FC<Props> = ({ currentUser, selectedDocId, onClearSelectedDoc }) => {
  const [documents, setDocuments] = useState<EnterpriseDocument[]>(documentService.getDocuments());
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDept, setSelectedDept] = useState<string>('ALL');
  const [selectedClass, setSelectedClass] = useState<string>('ALL');
  const [activeDocForModal, setActiveDocForModal] = useState<EnterpriseDocument | null>(null);
  const [showUploadModal, setShowUploadModal] = useState(false);

  useEffect(() => {
    const unsub = documentService.subscribe(() => {
      setDocuments([...documentService.getDocuments()]);
    });
    return unsub;
  }, []);

  useEffect(() => {
    if (selectedDocId) {
      const doc = documentService.getDocumentById(selectedDocId);
      if (doc) setActiveDocForModal(doc);
    }
  }, [selectedDocId]);

  const filteredDocs = documents.filter(doc => {
    const matchesSearch =
      doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.filename.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.owner.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesDept = selectedDept === 'ALL' || doc.department === selectedDept;
    const matchesClass = selectedClass === 'ALL' || doc.classification === selectedClass;
    return matchesSearch && matchesDept && matchesClass;
  });

  return (
    <div className="p-6 md:p-8 space-y-6 max-w-7xl mx-auto">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
            <span>Knowledge Base</span>
            <span className="text-xs font-mono font-normal text-slate-400">
              ({documents.length} verified documents)
            </span>
          </h1>
          <p className="text-xs md:text-sm text-slate-400 mt-0.5">
            Manage enterprise document ingestion, vector chunking, and RBAC/ABAC perimeter policies.
          </p>
        </div>

        <button
          onClick={() => setShowUploadModal(true)}
          className="flex items-center gap-2 px-3.5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-semibold shadow-md shadow-indigo-600/20 transition-colors self-start sm:self-auto"
        >
          <Plus size={15} />
          <span>Upload Document</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search by title, filename, or owner..."
            className="w-full pl-9 pr-4 py-2 bg-slate-900 border border-slate-800 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Department Filter */}
          <div className="flex items-center gap-1.5 bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1 text-xs">
            <span className="text-slate-400">Dept:</span>
            <select
              value={selectedDept}
              onChange={e => setSelectedDept(e.target.value)}
              className="bg-transparent text-white font-medium focus:outline-none cursor-pointer"
            >
              <option value="ALL">All Departments</option>
              <option value="ENGINEERING">Engineering</option>
              <option value="HR">HR</option>
              <option value="FINANCE">Finance</option>
              <option value="MANAGEMENT">Management</option>
              <option value="SECURITY">Security</option>
            </select>
          </div>

          {/* Classification Filter */}
          <div className="flex items-center gap-1.5 bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1 text-xs">
            <span className="text-slate-400">Class:</span>
            <select
              value={selectedClass}
              onChange={e => setSelectedClass(e.target.value)}
              className="bg-transparent text-white font-medium focus:outline-none cursor-pointer"
            >
              <option value="ALL">All Tiers</option>
              <option value="PUBLIC">PUBLIC</option>
              <option value="INTERNAL">INTERNAL</option>
              <option value="CONFIDENTIAL">CONFIDENTIAL</option>
              <option value="HIGHLY CONFIDENTIAL">HIGHLY CONFIDENTIAL</option>
            </select>
          </div>
        </div>
      </div>

      {/* Documents Table */}
      <div className="rounded-xl border border-slate-800 bg-slate-900/70 overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-800 bg-slate-950/60 text-slate-400 font-mono text-[11px] uppercase tracking-wider">
                <th className="py-3 px-4 font-semibold">Document Name</th>
                <th className="py-3 px-3 font-semibold">Department</th>
                <th className="py-3 px-3 font-semibold">Classification</th>
                <th className="py-3 px-3 font-semibold">Owner</th>
                <th className="py-3 px-3 font-semibold text-right">Pages / Chunks</th>
                <th className="py-3 px-3 font-semibold">Last Modified</th>
                <th className="py-3 px-3 font-semibold">Access Perimeter</th>
                <th className="py-3 px-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {filteredDocs.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-8 text-center text-slate-400">
                    No documents match your query filter.
                  </td>
                </tr>
              ) : (
                filteredDocs.map(doc => {
                  const accessDecision = permissionService.evaluateAccess(currentUser, doc);

                  return (
                    <tr
                      key={doc.id}
                      className="hover:bg-slate-800/40 transition-colors group cursor-pointer"
                      onClick={() => setActiveDocForModal(doc)}
                    >
                      {/* Name & Filename */}
                      <td className="py-3.5 px-4 font-medium text-slate-200">
                        <div className="flex items-center gap-2.5">
                          <FileText size={16} className="text-indigo-400 shrink-0" />
                          <div>
                            <div className="font-semibold text-white group-hover:text-indigo-300 transition-colors">
                              {doc.title}
                            </div>
                            <div className="text-[11px] text-slate-400 font-mono">
                              {doc.filename} · {doc.fileSize}
                            </div>
                          </div>
                        </div>
                      </td>

                      {/* Department */}
                      <td className="py-3.5 px-3 text-slate-300 font-medium">
                        {doc.department}
                      </td>

                      {/* Classification Badge */}
                      <td className="py-3.5 px-3">
                        <ClassificationBadge classification={doc.classification} />
                      </td>

                      {/* Owner */}
                      <td className="py-3.5 px-3 text-slate-400">
                        {doc.owner}
                      </td>

                      {/* Pages / Chunks */}
                      <td className="py-3.5 px-3 text-right font-mono text-slate-300 tabular-nums">
                        {doc.pages}p · {doc.chunksCount} chunks
                      </td>

                      {/* Last Modified */}
                      <td className="py-3.5 px-3 text-slate-400 font-mono text-[11px]">
                        {doc.lastUpdated}
                      </td>

                      {/* Access Level Status for Current User */}
                      <td className="py-3.5 px-3">
                        {accessDecision.allowed ? (
                          <span className="inline-flex items-center gap-1.5 text-[11px] text-emerald-400 font-mono font-medium">
                            <ShieldCheck size={13} className="text-emerald-400" />
                            <span>ACCESSIBLE</span>
                          </span>
                        ) : (
                          <span
                            className="inline-flex items-center gap-1.5 text-[11px] text-rose-400 font-mono font-medium"
                            title={accessDecision.reason}
                          >
                            <Lock size={13} className="text-rose-400" />
                            <span>RESTRICTED</span>
                          </span>
                        )}
                      </td>

                      {/* Actions */}
                      <td className="py-3.5 px-4 text-right">
                        <button
                          onClick={e => {
                            e.stopPropagation();
                            setActiveDocForModal(doc);
                          }}
                          className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium transition-colors inline-flex items-center gap-1"
                        >
                          <Eye size={12} />
                          <span>Inspect</span>
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Document Details & Permission Editor Modal */}
      <DocumentDetailModal
        document={activeDocForModal}
        onClose={() => {
          setActiveDocForModal(null);
          if (onClearSelectedDoc) onClearSelectedDoc();
        }}
      />

      {/* Upload Modal */}
      {showUploadModal && (
        <UploadModal
          onClose={() => setShowUploadModal(false)}
          onSuccess={() => {
            setDocuments([...documentService.getDocuments()]);
          }}
        />
      )}
    </div>
  );
};
