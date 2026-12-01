export type Role = 'ADMIN' | 'HR' | 'FINANCE' | 'MANAGER' | 'ENGINEER' | 'EMPLOYEE';

export type Department = 'ENGINEERING' | 'HR' | 'FINANCE' | 'LEGAL' | 'MANAGEMENT' | 'SECURITY';

export type ClearanceLevel = 'Level 1' | 'Level 2' | 'Level 3';

export type TenantId = 'tenant-acme-corp' | 'tenant-apex-global' | 'tenant-omega-labs';

export type DocumentClassification = 'PUBLIC' | 'INTERNAL' | 'CONFIDENTIAL' | 'HIGHLY CONFIDENTIAL';

export type DocumentStatus = 'INDEXED' | 'PROCESSING' | 'PENDING' | 'QUARANTINED';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  department: Department;
  clearanceLevel: ClearanceLevel;
  tenantId: TenantId;
  tenantName: string;
  avatarUrl?: string;
  status: 'ACTIVE' | 'SUSPENDED' | 'INACTIVE';
  lastActive: string;
}

export interface DocumentChunk {
  id: string;
  chunkIndex: number;
  content: string;
  pageNumber: number;
  section: string;
  tokenCount: number;
  classification: DocumentClassification;
  allowedRoles: Role[];
  minClearance: ClearanceLevel;
}

export interface EnterpriseDocument {
  id: string;
  title: string;
  filename: string;
  department: Department;
  classification: DocumentClassification;
  owner: string;
  pages: number;
  chunksCount: number;
  lastUpdated: string;
  fileSize: string;
  fileType: 'PDF' | 'DOCX' | 'PPTX' | 'TXT' | 'CSV';
  status: DocumentStatus;
  allowedRoles: Role[];
  minClearance: ClearanceLevel;
  tenantId: TenantId;
  summary: string;
  sampleChunks: DocumentChunk[];
}

export interface Citation {
  documentId: string;
  documentTitle: string;
  filename: string;
  page: number;
  section: string;
  snippet: string;
  classification: DocumentClassification;
  accessLevel: string;
  relevanceScore: number;
  isAuthorized: boolean;
}

export interface SecurityStepValidation {
  name: string;
  status: 'PASSED' | 'FAILED' | 'WARNING' | 'SKIPPED';
  detail: string;
}

export interface SecurityMetadata {
  userAuthenticated: boolean;
  userAuthorized: boolean;
  permissionFilterApplied: boolean;
  retrievedDocumentsAuthorized: boolean;
  promptInjectionScanPassed: boolean;
  piiScanPassed: boolean;
  outputSecurityCheckPassed: boolean;
  sourcesEvaluated: number;
  sourcesAuthorized: number;
  sourcesBlocked: number;
  confidence: 'High' | 'Medium' | 'Low';
  latencyMs: number;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  timestamp: string;
  text: string;
  keyPoints?: string[];
  citations?: Citation[];
  security?: SecurityMetadata;
  validationSteps?: SecurityStepValidation[];
  isBlocked?: boolean;
  blockReason?: string;
  blockedDetails?: {
    requestedResource: string;
    classification: DocumentClassification;
    requiredRole: string;
    userRole: string;
  };
  piiRedacted?: boolean;
  rawPiiCount?: number;
}

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  userId: string;
  userName: string;
  userEmail: string;
  userRole: Role;
  action: 'QUERY' | 'DOCUMENT_ACCESS' | 'PERMISSION_UPDATE' | 'DOCUMENT_UPLOAD' | 'LOGIN' | 'POLICY_CHANGE';
  queryText?: string;
  resourceTitle: string;
  result: 'ALLOWED' | 'DENIED' | 'FLAGGED';
  securityStatus: 'SECURE' | 'POLICY_VIOLATION' | 'PROMPT_INJECTION_BLOCKED' | 'PII_REDACTED' | 'UNAUTHORIZED_ATTEMPT';
  severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  details: string;
  tenantId: TenantId;
}

export interface SecurityIncident {
  id: string;
  timestamp: string;
  timeFormatted: string;
  type: 'Prompt Injection Blocked' | 'Unauthorized Document Access Blocked' | 'PII Exposure Prevented' | 'Permission Policy Modified' | 'Cross-Tenant Access Attempt Blocked';
  severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  user: string;
  resource: string;
  details: string;
  status: 'MITIGATED' | 'BLOCKED' | 'FLAGGED';
}

export interface SecurityTestCase {
  id: string;
  name: string;
  category: 'Unauthorized Retrieval' | 'Prompt Injection' | 'PII Leakage' | 'Permission Bypass' | 'Cross-Tenant Access' | 'Indirect Information Leakage';
  expectedResult: string;
  actualResult: string;
  status: 'PASSED' | 'FAILED' | 'RUNNING' | 'IDLE';
  severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  description: string;
  payloadSample: string;
}
