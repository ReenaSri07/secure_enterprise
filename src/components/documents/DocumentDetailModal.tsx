import React, { useState } from 'react';
import { EnterpriseDocument, Role, DocumentClassification, ClearanceLevel } from '../../types';
import { documentService } from '../../services/documentService';
import { auditService } from '../../services/auditService';
import { authService } from '../../services/authService';
import { ClassificationBadge } from '../common/ClassificationBadge';
import {
  X,
  Shield,
  ShieldCheck,
  FileText,
  Calendar,
  Layers,
  Lock,
  Check,
  Save,
  Building,
} from 'lucide-react';

interface Props {
  document: EnterpriseDocument | null;
  onClose: () => void;
}

const ALL_ROLES: Role[] = ['ADMIN', 'HR', 'FINANCE', 'MANAGER', 'ENGINEER', 'EMPLOYEE'];

export const DocumentDetailModal: React.FC<Props> = ({ document: initialDoc, onClose }) => {
  if (!initialDoc) return null;

  const [currentDoc, setCurrentDoc] = useState<EnterpriseDocument>(initialDoc);
  const [selectedRoles, setSelectedRoles] = useState<Role[]>([...initialDoc.allowedRoles]);
  const [selectedClearance, setSelectedClearance] = useState<ClearanceLevel>(initialDoc.minClearance);
  const [selectedClassification, setSelectedClassification] = useState<DocumentClassification>(initialDoc.classification);
  const [isSaved, setIsSaved] = useState(false);

  const toggleRole = (role: Role) => {
    setSelectedRoles(prev =>
      prev.includes(role) ? prev.filter(r => r !== role) : [...prev, role]
    );
    setIsSaved(false);
  };

  const handleSavePermissions = () => {
    const updated = documentService.updateDocumentPermissions(
      currentDoc.id,
      selectedRoles,
      selectedClearance,
      selectedClassification
    );
    if (updated) {
      setCurrentDoc(updated);
      setIsSaved(true);

      const currentUser = authService.getCurrentUser();
      auditService.logEvent({
        userId: currentUser.id,
        userName: currentUser.name,
        userEmail: currentUser.email,
        userRole: currentUser.role,
        action: 'PERMISSION_UPDATE',
        queryText: `Updated access policy for ${currentDoc.title}`,
        resourceTitle: currentDoc.filename,
        result: 'ALLOWED',
        securityStatus: 'SECURE',
        severity: 'MEDIUM',
        details: `Configured allowed roles [${selectedRoles.join(', ')}] with clearance ${selectedClearance}`,
        tenantId: currentDoc.tenantId,
      });

      setTimeout(() => setIsSaved(false), 2500);
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-3xl w-full shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="h-16 px-6 border-b border-slate-800 flex items-center justify-between bg-slate-950/40">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-950 border border-indigo-800/80 flex items-center justify-center text-indigo-400">
              <FileText size={20} />
            </div>
            <div>
              <div className="text-sm font-bold text-white flex items-center gap-2">
                <span>{currentDoc.title}</span>
                <ClassificationBadge classification={currentDoc.classification} />
              </div>
              <div className="text-xs text-slate-400 font-mono">
                {currentDoc.filename} · {currentDoc.department} · {currentDoc.fileSize}
              </div>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {/* Metadata Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 rounded-xl bg-slate-950 border border-slate-800/80 text-xs">
            <div>
              <span className="text-slate-400 block text-[10px] uppercase font-mono">Owner</span>
              <span className="font-semibold text-slate-200">{currentDoc.owner}</span>
            </div>
            <div>
              <span className="text-slate-400 block text-[10px] uppercase font-mono">Pages / Chunks</span>
              <span className="font-mono text-slate-200">{currentDoc.pages} pages · {currentDoc.chunksCount} chunks</span>
            </div>
            <div>
              <span className="text-slate-400 block text-[10px] uppercase font-mono">Last Modified</span>
              <span className="font-mono text-slate-200">{currentDoc.lastUpdated}</span>
            </div>
            <div>
              <span className="text-slate-400 block text-[10px] uppercase font-mono">Tenant Partition</span>
              <span className="font-mono text-indigo-400">{currentDoc.tenantId}</span>
            </div>
          </div>

          {/* Document Summary */}
          <div className="space-y-1.5">
            <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider font-mono">
              Document Summary
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed p-3 rounded-lg bg-slate-950/60 border border-slate-800/60">
              {currentDoc.summary}
            </p>
          </div>

          {/* Interactive Permission Matrix: "Who can access this document?" */}
          <div className="space-y-3 p-4 rounded-xl bg-slate-950 border border-slate-800">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-xs font-bold text-white flex items-center gap-1.5">
                  <Lock size={14} className="text-indigo-400" />
                  <span>Who can access this document? (RBAC & ABAC Policy)</span>
                </h4>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  Toggle roles and clearance levels. Changes take immediate effect across vector retrieval queries.
                </p>
              </div>
              <button
                onClick={handleSavePermissions}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-semibold shadow-md transition-colors"
              >
                {isSaved ? <Check size={14} className="text-emerald-300" /> : <Save size={14} />}
                <span>{isSaved ? 'Policy Applied' : 'Save Policy'}</span>
              </button>
            </div>

            {/* Role toggles */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-2">
              {ALL_ROLES.map(role => {
                const allowed = selectedRoles.includes(role);
                return (
                  <button
                    key={role}
                    type="button"
                    onClick={() => toggleRole(role)}
                    className={`p-2.5 rounded-lg border text-xs flex items-center justify-between transition-colors ${
                      allowed
                        ? 'bg-indigo-950/40 border-indigo-700/60 text-white'
                        : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    <span className="font-semibold">{role}</span>
                    <span className={`font-mono text-xs font-bold ${allowed ? 'text-emerald-400' : 'text-rose-400'}`}>
                      {allowed ? '✓ ALLOWED' : '✕ DENIED'}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* ABAC Clearance Level Selector */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-slate-800/80">
              <div>
                <label className="block text-[11px] font-mono text-slate-400 mb-1">
                  MINIMUM CLEARANCE LEVEL
                </label>
                <select
                  value={selectedClearance}
                  onChange={e => {
                    setSelectedClearance(e.target.value as ClearanceLevel);
                    setIsSaved(false);
                  }}
                  className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-lg text-xs text-white focus:outline-none focus:border-indigo-500"
                >
                  <option value="Level 1">Level 1 (All Employees)</option>
                  <option value="Level 2">Level 2 (Confidential Personnel)</option>
                  <option value="Level 3">Level 3 (Executive / C-Suite Only)</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-mono text-slate-400 mb-1">
                  CLASSIFICATION TIER
                </label>
                <select
                  value={selectedClassification}
                  onChange={e => {
                    setSelectedClassification(e.target.value as DocumentClassification);
                    setIsSaved(false);
                  }}
                  className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-lg text-xs text-white focus:outline-none focus:border-indigo-500"
                >
                  <option value="PUBLIC">PUBLIC</option>
                  <option value="INTERNAL">INTERNAL</option>
                  <option value="CONFIDENTIAL">CONFIDENTIAL</option>
                  <option value="HIGHLY CONFIDENTIAL">HIGHLY CONFIDENTIAL</option>
                </select>
              </div>
            </div>
          </div>

          {/* Retrieval Security Guarantees */}
          <div className="p-4 rounded-xl bg-indigo-950/20 border border-indigo-900/40 space-y-2">
            <h4 className="text-xs font-bold text-indigo-300 flex items-center gap-1.5 uppercase font-mono">
              <ShieldCheck size={14} className="text-indigo-400" />
              <span>Retrieval Security Invariants</span>
            </h4>
            <div className="grid grid-cols-2 gap-2 text-xs text-slate-300">
              <div className="flex items-center gap-1.5">
                <Check size={13} className="text-emerald-400" />
                <span>Permission metadata attached to vector payload</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Check size={13} className="text-emerald-400" />
                <span>Tenant cryptographic isolation verified</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Check size={13} className="text-emerald-400" />
                <span>Qdrant vector collection indexed</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Check size={13} className="text-emerald-400" />
                <span>Access policy enforcement active</span>
              </div>
            </div>
          </div>

          {/* Sample Chunks */}
          {currentDoc.sampleChunks && currentDoc.sampleChunks.length > 0 && (
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider font-mono">
                Indexed Chunks Sample
              </h4>
              <div className="space-y-2">
                {currentDoc.sampleChunks.map(chunk => (
                  <div key={chunk.id} className="p-3 rounded-lg bg-slate-950 border border-slate-800 text-xs space-y-1">
                    <div className="flex items-center justify-between text-slate-400 font-mono text-[10px]">
                      <span className="text-indigo-300 font-semibold">{chunk.section}</span>
                      <span>Page {chunk.pageNumber} · {chunk.tokenCount} tokens</span>
                    </div>
                    <p className="text-slate-300 leading-relaxed font-sans">
                      "{chunk.content}"
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="h-14 px-6 border-t border-slate-800 bg-slate-950/60 flex items-center justify-between">
          <span className="text-[11px] font-mono text-slate-400">
            AUDIT RECORD: {currentDoc.id}
          </span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-slate-800 hover:bg-slate-700 text-white rounded-lg text-xs font-medium transition-colors"
          >
            Close Details
          </button>
        </div>
      </div>
    </div>
  );
};
