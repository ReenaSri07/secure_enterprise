import React, { useState } from 'react';
import { Department, DocumentClassification, Role, ClearanceLevel } from '../../types';
import { documentService } from '../../services/documentService';
import { auditService } from '../../services/auditService';
import { authService } from '../../services/authService';
import {
  X,
  UploadCloud,
  CheckCircle2,
  FileCheck,
  Shield,
  Layers,
  Sparkles,
  ArrowRight,
  Database,
} from 'lucide-react';

interface Props {
  onClose: () => void;
  onSuccess: () => void;
}

const UPLOAD_STEPS = [
  'File uploaded to secure staging',
  'Text and structural elements extracted',
  'Document semantic chunking executed',
  'Metadata and ABAC attributes generated',
  'OpenAI text-embedding-3-small vectors created',
  'Tenant partition & RBAC permissions configured',
  'Vector database indexing complete (Qdrant)',
];

export const UploadModal: React.FC<Props> = ({ onClose, onSuccess }) => {
  const [fileTitle, setFileTitle] = useState('');
  const [department, setDepartment] = useState<Department>('ENGINEERING');
  const [classification, setClassification] = useState<DocumentClassification>('INTERNAL');
  const [minClearance, setMinClearance] = useState<ClearanceLevel>('Level 1');
  const [allowedRoles, setAllowedRoles] = useState<Role[]>(['ADMIN', 'MANAGER', 'ENGINEER', 'EMPLOYEE']);
  const [fileName, setFileName] = useState('New_Enterprise_Runbook.pdf');
  const [isProcessing, setIsProcessing] = useState(false);
  const [currentStepIndex, setCurrentStepIndex] = useState(-1);
  const [isDone, setIsDone] = useState(false);

  const handleStartUpload = () => {
    if (!fileTitle.trim()) return;

    setIsProcessing(true);
    setCurrentStepIndex(0);

    const stepInterval = setInterval(() => {
      setCurrentStepIndex(prev => {
        if (prev < UPLOAD_STEPS.length - 1) {
          return prev + 1;
        } else {
          clearInterval(stepInterval);
          setIsDone(true);
          setIsProcessing(false);

          // Save to document service
          const currentUser = authService.getCurrentUser();
          const newDoc = documentService.addDocument({
            title: fileTitle,
            filename: fileName,
            department,
            classification,
            owner: `${currentUser.name} (${currentUser.role})`,
            pages: Math.floor(Math.random() * 20) + 5,
            chunksCount: Math.floor(Math.random() * 80) + 20,
            lastUpdated: new Date().toISOString().split('T')[0],
            fileSize: '2.1 MB',
            fileType: 'PDF',
            status: 'INDEXED',
            allowedRoles,
            minClearance,
            tenantId: currentUser.tenantId,
            summary: `Enterprise document for ${department}: ${fileTitle}. Indexed with ${classification} clearance and strict vector payload security boundaries.`,
            sampleChunks: [
              {
                id: `chunk-new-${Date.now()}`,
                chunkIndex: 1,
                pageNumber: 1,
                section: 'Executive Overview',
                tokenCount: 220,
                classification,
                allowedRoles,
                minClearance,
                content: `Ingested document: ${fileTitle}. Verified and securely indexed under ${department} department for tenant ${currentUser.tenantName}.`,
              },
            ],
          });

          // Log Audit event
          auditService.logEvent({
            userId: currentUser.id,
            userName: currentUser.name,
            userEmail: currentUser.email,
            userRole: currentUser.role,
            action: 'DOCUMENT_UPLOAD',
            queryText: `Uploaded ${fileTitle}`,
            resourceTitle: fileName,
            result: 'ALLOWED',
            securityStatus: 'SECURE',
            severity: 'LOW',
            details: `Processed into ${newDoc.chunksCount} chunks with classification ${classification}`,
            tenantId: currentUser.tenantId,
          });

          return prev;
        }
      });
    }, 450);
  };

  return (
    <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-xl w-full shadow-2xl overflow-hidden flex flex-col">
        {/* Header */}
        <div className="h-16 px-6 border-b border-slate-800 flex items-center justify-between bg-slate-950/40">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-indigo-950 border border-indigo-800 flex items-center justify-center text-indigo-400">
              <UploadCloud size={18} />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white">Upload Knowledge Base Document</h3>
              <p className="text-xs text-slate-400">Supported: PDF, DOCX, PPTX, TXT, CSV (Max 50MB)</p>
            </div>
          </div>
          <button
            onClick={onClose}
            disabled={isProcessing}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors disabled:opacity-50"
          >
            <X size={18} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-5">
          {!isProcessing && !isDone ? (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  Document Title
                </label>
                <input
                  type="text"
                  value={fileTitle}
                  onChange={e => {
                    setFileTitle(e.target.value);
                    setFileName(e.target.value.replace(/\s+/g, '_') + '.pdf');
                  }}
                  placeholder="e.g. Q4 Cloud Security Standard"
                  className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    Department
                  </label>
                  <select
                    value={department}
                    onChange={e => setDepartment(e.target.value as Department)}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white focus:outline-none focus:border-indigo-500"
                  >
                    <option value="ENGINEERING">ENGINEERING</option>
                    <option value="HR">HR</option>
                    <option value="FINANCE">FINANCE</option>
                    <option value="LEGAL">LEGAL</option>
                    <option value="MANAGEMENT">MANAGEMENT</option>
                    <option value="SECURITY">SECURITY</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    Classification Tier
                  </label>
                  <select
                    value={classification}
                    onChange={e => setClassification(e.target.value as DocumentClassification)}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white focus:outline-none focus:border-indigo-500"
                  >
                    <option value="PUBLIC">PUBLIC</option>
                    <option value="INTERNAL">INTERNAL</option>
                    <option value="CONFIDENTIAL">CONFIDENTIAL</option>
                    <option value="HIGHLY CONFIDENTIAL">HIGHLY CONFIDENTIAL</option>
                  </select>
                </div>
              </div>

              {/* Fake file drop area */}
              <div className="border-2 border-dashed border-slate-800 hover:border-indigo-600/60 rounded-xl p-6 text-center bg-slate-950/40 transition-colors">
                <FileCheck size={28} className="mx-auto text-indigo-400 mb-2" />
                <div className="text-xs font-semibold text-slate-200">
                  {fileName || 'Select file to ingest'}
                </div>
                <div className="text-[11px] text-slate-400 mt-1">
                  Automated OCR, token chunking, and vector embedding will execute upon submission.
                </div>
              </div>
            </div>
          ) : (
            /* Progress Pipeline UI (Requirement #12) */
            <div className="space-y-4 py-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-white">Ingestion & Indexing Pipeline</span>
                <span className="font-mono text-indigo-400">
                  {isDone ? 'COMPLETE (7/7)' : `STEP ${currentStepIndex + 1}/7`}
                </span>
              </div>

              <div className="space-y-2.5">
                {UPLOAD_STEPS.map((step, idx) => {
                  const isFinished = idx <= currentStepIndex;
                  const isCurrent = idx === currentStepIndex && isProcessing;

                  return (
                    <div
                      key={idx}
                      className={`flex items-center gap-3 p-2.5 rounded-lg border text-xs transition-colors ${
                        isFinished
                          ? 'bg-emerald-950/20 border-emerald-900/50 text-slate-200'
                          : 'bg-slate-950/40 border-slate-800 text-slate-400'
                      }`}
                    >
                      {isFinished ? (
                        <CheckCircle2 size={16} className="text-emerald-400 shrink-0" />
                      ) : (
                        <div className="w-4 h-4 rounded-full border border-slate-700 shrink-0" />
                      )}
                      <span className={isCurrent ? 'font-bold text-white' : ''}>{step}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="h-16 px-6 border-t border-slate-800 bg-slate-950/60 flex items-center justify-between">
          {!isDone ? (
            <>
              <button
                type="button"
                onClick={onClose}
                disabled={isProcessing}
                className="px-4 py-2 text-xs font-medium text-slate-400 hover:text-white transition-colors disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleStartUpload}
                disabled={!fileTitle.trim() || isProcessing}
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-800 disabled:text-slate-600 text-white rounded-lg text-xs font-semibold flex items-center gap-2 shadow-md transition-colors"
              >
                <span>{isProcessing ? 'Processing Pipeline...' : 'Start Ingestion'}</span>
                <ArrowRight size={14} />
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={() => {
                onSuccess();
                onClose();
              }}
              className="w-full py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-semibold shadow-md transition-colors"
            >
              Document Successfully Indexed — View in Knowledge Base
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
