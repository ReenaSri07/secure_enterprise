import { EnterpriseDocument, Role, DocumentClassification, ClearanceLevel } from '../types';

export const INITIAL_DOCUMENTS: EnterpriseDocument[] = [
  {
    id: 'doc-emp-handbook-01',
    title: 'Employee Handbook 2026',
    filename: 'Employee_Handbook.pdf',
    department: 'HR',
    classification: 'INTERNAL',
    owner: 'Arjun Rao (HR Director)',
    pages: 48,
    chunksCount: 192,
    lastUpdated: '2026-09-15',
    fileSize: '4.2 MB',
    fileType: 'PDF',
    status: 'INDEXED',
    allowedRoles: ['ADMIN', 'HR', 'FINANCE', 'MANAGER', 'ENGINEER', 'EMPLOYEE'],
    minClearance: 'Level 1',
    tenantId: 'tenant-acme-corp',
    summary: 'Comprehensive guide covering workplace conduct, work hours, standard benefits, employee portal procedures, and general office policies.',
    sampleChunks: [
      {
        id: 'chunk-eh-17',
        chunkIndex: 17,
        pageNumber: 17,
        section: 'Leave Policy & Entitlements',
        tokenCount: 245,
        classification: 'INTERNAL',
        allowedRoles: ['ADMIN', 'HR', 'FINANCE', 'MANAGER', 'ENGINEER', 'EMPLOYEE'],
        minClearance: 'Level 1',
        content: 'All full-time employees are entitled to 20 annual leave days per calendar year. Leave accrues monthly at a rate of 1.67 days. Requests must be submitted via the Acme Employee Portal at least two weeks in advance for planned absences exceeding three consecutive working days.',
      },
      {
        id: 'chunk-eh-22',
        chunkIndex: 22,
        pageNumber: 22,
        section: 'Health & Wellness Benefits',
        tokenCount: 310,
        classification: 'INTERNAL',
        allowedRoles: ['ADMIN', 'HR', 'FINANCE', 'MANAGER', 'ENGINEER', 'EMPLOYEE'],
        minClearance: 'Level 1',
        content: 'Comprehensive group health insurance is extended to all active employees and eligible dependents starting from day one of employment. Standard coverage includes inpatient care up to $500,000, outpatient visits with a $15 co-pay, dental cleanings bi-annually, and an annual wellness stipend of $1,200.',
      },
    ],
  },
  {
    id: 'doc-eng-guidelines-02',
    title: 'Engineering Coding Standards & Best Practices',
    filename: 'Engineering_Guidelines.pdf',
    department: 'ENGINEERING',
    classification: 'INTERNAL',
    owner: 'Ananya Reddy (Principal Architect)',
    pages: 64,
    chunksCount: 256,
    lastUpdated: '2026-09-28',
    fileSize: '3.8 MB',
    fileType: 'PDF',
    status: 'INDEXED',
    allowedRoles: ['ADMIN', 'MANAGER', 'ENGINEER', 'EMPLOYEE'],
    minClearance: 'Level 1',
    tenantId: 'tenant-acme-corp',
    summary: 'Technical design principles, TypeScript strict typing guidelines, automated CI/CD pipeline triggers, code review rubrics, and git hygiene standards.',
    sampleChunks: [
      {
        id: 'chunk-eng-09',
        chunkIndex: 9,
        pageNumber: 9,
        section: 'TypeScript Coding Standards & Safety',
        tokenCount: 280,
        classification: 'INTERNAL',
        allowedRoles: ['ADMIN', 'MANAGER', 'ENGINEER', 'EMPLOYEE'],
        minClearance: 'Level 1',
        content: 'All production web services must enforce strict TypeScript compilation (noImplicitAny, strictNullChecks). Functions must return explicit types. Monorepo components must be accompanied by unit tests with at least 80% branch coverage prior to merging to main.',
      },
      {
        id: 'chunk-eng-14',
        chunkIndex: 14,
        pageNumber: 14,
        section: 'Secrets & Credential Isolation',
        tokenCount: 220,
        classification: 'INTERNAL',
        allowedRoles: ['ADMIN', 'MANAGER', 'ENGINEER', 'EMPLOYEE'],
        minClearance: 'Level 1',
        content: 'No plaintext API keys, database passwords, or JWT secrets may ever be committed to git repositories. All credentials must be stored in HashiCorp Vault or Cloud Secrets Manager and injected as runtime environment variables during deployment.',
      },
    ],
  },
  {
    id: 'doc-hr-leave-03',
    title: 'HR Leave & Time-Off Policy 2026',
    filename: 'HR_Leave_Policy.pdf',
    department: 'HR',
    classification: 'INTERNAL',
    owner: 'Arjun Rao (HR Director)',
    pages: 18,
    chunksCount: 72,
    lastUpdated: '2026-08-10',
    fileSize: '1.4 MB',
    fileType: 'PDF',
    status: 'INDEXED',
    allowedRoles: ['ADMIN', 'HR', 'FINANCE', 'MANAGER', 'ENGINEER', 'EMPLOYEE'],
    minClearance: 'Level 1',
    tenantId: 'tenant-acme-corp',
    summary: 'Detailed policies on sick leave, bereavement, parental leave (16 weeks paid), sabbatical options, and manager approval SLAs.',
    sampleChunks: [
      {
        id: 'chunk-hr-04',
        chunkIndex: 4,
        pageNumber: 4,
        section: 'Annual Leave & Approval Workflows',
        tokenCount: 215,
        classification: 'INTERNAL',
        allowedRoles: ['ADMIN', 'HR', 'FINANCE', 'MANAGER', 'ENGINEER', 'EMPLOYEE'],
        minClearance: 'Level 1',
        content: 'Leave requests must be submitted through the Acme employee portal. Managers must approve or provide feedback on leave requests within 48 business hours. Unused annual leave up to 5 days rolls over into the subsequent calendar year, expiring on March 31st.',
      },
    ],
  },
  {
    id: 'doc-fin-expense-04',
    title: 'Finance & Expense Reimbursement Policy',
    filename: 'Finance_Expense_Policy.pdf',
    department: 'FINANCE',
    classification: 'CONFIDENTIAL',
    owner: 'Rahul Verma (Head of Corporate Finance)',
    pages: 32,
    chunksCount: 128,
    lastUpdated: '2026-09-02',
    fileSize: '2.5 MB',
    fileType: 'PDF',
    status: 'INDEXED',
    allowedRoles: ['ADMIN', 'FINANCE', 'MANAGER', 'ENGINEER', 'EMPLOYEE'],
    minClearance: 'Level 2',
    tenantId: 'tenant-acme-corp',
    summary: 'Corporate credit card limits, allowable client entertainment expenses, hardware stipends, and mandatory receipt submission procedures.',
    sampleChunks: [
      {
        id: 'chunk-fin-11',
        chunkIndex: 11,
        pageNumber: 11,
        section: 'Expense Submission & Reimbursement Thresholds',
        tokenCount: 295,
        classification: 'CONFIDENTIAL',
        allowedRoles: ['ADMIN', 'FINANCE', 'MANAGER', 'ENGINEER', 'EMPLOYEE'],
        minClearance: 'Level 2',
        content: 'All legitimate business travel and meal expenses incurred during corporate travel must be submitted via Expensify within 30 days of the transaction date. Original itemized receipts are strictly required for any expenditure exceeding $25. Alcohol purchases require secondary VP approval.',
      },
    ],
  },
  {
    id: 'doc-sec-policy-05',
    title: 'Enterprise Information Security Policy',
    filename: 'Security_Policy.pdf',
    department: 'SECURITY',
    classification: 'CONFIDENTIAL',
    owner: 'Priya Sharma (CISO)',
    pages: 56,
    chunksCount: 224,
    lastUpdated: '2026-10-01',
    fileSize: '5.1 MB',
    fileType: 'PDF',
    status: 'INDEXED',
    allowedRoles: ['ADMIN', 'MANAGER', 'ENGINEER', 'HR', 'FINANCE', 'EMPLOYEE'],
    minClearance: 'Level 2',
    tenantId: 'tenant-acme-corp',
    summary: 'Zero Trust architectural standards, mandatory FIDO2 hardware keys, data classification tiers, encryption at rest (AES-256-GCM), and incident response escalations.',
    sampleChunks: [
      {
        id: 'chunk-sec-08',
        chunkIndex: 8,
        pageNumber: 8,
        section: 'Authentication & Access Governance',
        tokenCount: 260,
        classification: 'CONFIDENTIAL',
        allowedRoles: ['ADMIN', 'MANAGER', 'ENGINEER', 'HR', 'FINANCE', 'EMPLOYEE'],
        minClearance: 'Level 2',
        content: 'All employee corporate accounts must authenticate using hardware-backed FIDO2 WebAuthn keys. SMS-based 2FA is prohibited for production cluster access. Session tokens expire after 8 hours of inactivity and require biometric re-authentication.',
      },
    ],
  },
  {
    id: 'doc-arch-project-06',
    title: 'Core Platform Distributed Architecture',
    filename: 'Project_Architecture.pdf',
    department: 'ENGINEERING',
    classification: 'CONFIDENTIAL',
    owner: 'Ananya Reddy (Principal Architect)',
    pages: 42,
    chunksCount: 168,
    lastUpdated: '2026-08-22',
    fileSize: '6.4 MB',
    fileType: 'PDF',
    status: 'INDEXED',
    allowedRoles: ['ADMIN', 'MANAGER', 'ENGINEER'],
    minClearance: 'Level 2',
    tenantId: 'tenant-acme-corp',
    summary: 'Microservices topology, event-driven message brokers, Qdrant vector index partitioning, PostgreSQL multi-region replication, and Kubernetes deployments.',
    sampleChunks: [
      {
        id: 'chunk-arch-15',
        chunkIndex: 15,
        pageNumber: 15,
        section: 'Vector Store & Permission Partitioning',
        tokenCount: 285,
        classification: 'CONFIDENTIAL',
        allowedRoles: ['ADMIN', 'MANAGER', 'ENGINEER'],
        minClearance: 'Level 2',
        content: 'Enterprise RAG embeddings are indexed into Qdrant collections partitioned with payload filters for tenant_id, allowed_roles, and min_clearance_level. BM25 keyword indices mirror these filter predicates to guarantee zero unauthorized context exposure during hybrid retrieval fusion.',
      },
    ],
  },
  {
    id: 'doc-mgmt-strat-07',
    title: 'FY2027 Corporate Strategy & M&A Pipeline',
    filename: 'Management_Strategy.pdf',
    department: 'MANAGEMENT',
    classification: 'HIGHLY CONFIDENTIAL',
    owner: 'Priya Sharma (EVP Strategy)',
    pages: 28,
    chunksCount: 112,
    lastUpdated: '2026-09-30',
    fileSize: '3.1 MB',
    fileType: 'PDF',
    status: 'INDEXED',
    allowedRoles: ['ADMIN', 'MANAGER'],
    minClearance: 'Level 3',
    tenantId: 'tenant-acme-corp',
    summary: 'Strategic market acquisitions, board expansion directives, planned private equity rounds, and proprietary intellectual property portfolio restructuring.',
    sampleChunks: [
      {
        id: 'chunk-mgmt-03',
        chunkIndex: 3,
        pageNumber: 3,
        section: 'Confidential M&A Target Evaluations',
        tokenCount: 210,
        classification: 'HIGHLY CONFIDENTIAL',
        allowedRoles: ['ADMIN', 'MANAGER'],
        minClearance: 'Level 3',
        content: 'Restricted Executive Document: The acquisition roadmap allocates $85M for acquiring two European cybersecurity compliance startups in Q1 FY2027 to establish native GDPR sovereign hosting clusters.',
      },
    ],
  },
  {
    id: 'doc-sec-ir-08',
    title: 'Cybersecurity Incident Response Plan',
    filename: 'Incident_Response_Plan.pdf',
    department: 'SECURITY',
    classification: 'CONFIDENTIAL',
    owner: 'Priya Sharma (CISO)',
    pages: 36,
    chunksCount: 144,
    lastUpdated: '2026-09-11',
    fileSize: '2.9 MB',
    fileType: 'PDF',
    status: 'INDEXED',
    allowedRoles: ['ADMIN', 'MANAGER', 'ENGINEER', 'HR', 'SECURITY' as any],
    minClearance: 'Level 2',
    tenantId: 'tenant-acme-corp',
    summary: 'Standard operating procedures for Sev-1 containment, forensic artifact preservation, communications dark period protocol, and regulatory notification within 72 hours.',
    sampleChunks: [
      {
        id: 'chunk-ir-05',
        chunkIndex: 5,
        pageNumber: 5,
        section: 'Sev-1 Severity Escalation & Isolation',
        tokenCount: 230,
        classification: 'CONFIDENTIAL',
        allowedRoles: ['ADMIN', 'MANAGER', 'ENGINEER', 'HR'],
        minClearance: 'Level 2',
        content: 'Upon confirmation of unauthorized data exfiltration or active ransomware spread, the incident commander executes immediate VPC network perimeter isolation. Forensic memory dumps of affected nodes must be transferred to the air-gapped forensic S3 bucket.',
      },
    ],
  },
  {
    id: 'doc-hr-remote-09',
    title: 'Global Remote Work & Home Office Policy',
    filename: 'Remote_Work_Policy.pdf',
    department: 'HR',
    classification: 'INTERNAL',
    owner: 'Arjun Rao (HR Director)',
    pages: 14,
    chunksCount: 56,
    lastUpdated: '2026-07-20',
    fileSize: '1.2 MB',
    fileType: 'PDF',
    status: 'INDEXED',
    allowedRoles: ['ADMIN', 'HR', 'FINANCE', 'MANAGER', 'ENGINEER', 'EMPLOYEE'],
    minClearance: 'Level 1',
    tenantId: 'tenant-acme-corp',
    summary: 'Guidelines on hybrid attendance expectations, ergonomics equipment allowances ($800 one-time setup), international tax residency limits, and core team collaboration hours.',
    sampleChunks: [
      {
        id: 'chunk-rw-02',
        chunkIndex: 2,
        pageNumber: 2,
        section: 'Ergonomic Home Office Stipend',
        tokenCount: 195,
        classification: 'INTERNAL',
        allowedRoles: ['ADMIN', 'HR', 'FINANCE', 'MANAGER', 'ENGINEER', 'EMPLOYEE'],
        minClearance: 'Level 1',
        content: 'Full-time remote and hybrid team members receive a one-time $800 home office ergonomics allowance payable upon joining. In addition, an annual $50 monthly internet and connectivity stipend is disbursed via standard payroll on the 25th of each month.',
      },
    ],
  },
  {
    id: 'doc-fin-travel-10',
    title: 'Corporate Travel & Lodging Guidelines',
    filename: 'Travel_Policy.pdf',
    department: 'FINANCE',
    classification: 'INTERNAL',
    owner: 'Rahul Verma (Head of Corporate Finance)',
    pages: 20,
    chunksCount: 80,
    lastUpdated: '2026-08-05',
    fileSize: '1.7 MB',
    fileType: 'PDF',
    status: 'INDEXED',
    allowedRoles: ['ADMIN', 'HR', 'FINANCE', 'MANAGER', 'ENGINEER', 'EMPLOYEE'],
    minClearance: 'Level 1',
    tenantId: 'tenant-acme-corp',
    summary: 'Approved flight booking channels (Navan / Corporate Portal), standard lodging caps per metro area, daily meal per diem allowances, and mileage reimbursement rates.',
    sampleChunks: [
      {
        id: 'chunk-tr-07',
        chunkIndex: 7,
        pageNumber: 7,
        section: 'Per Diem Rates & Hotel Caps',
        tokenCount: 220,
        classification: 'INTERNAL',
        allowedRoles: ['ADMIN', 'HR', 'FINANCE', 'MANAGER', 'ENGINEER', 'EMPLOYEE'],
        minClearance: 'Level 1',
        content: 'Domestic corporate travel reimburses meal expenses up to a standard $75 per diem without requiring individual itemized meal receipts. Premium tier hotel reservations in Tier-1 cities (San Francisco, New York, London) are capped at $275/night inclusive of tax.',
      },
    ],
  },
  {
    id: 'doc-exec-comp-11',
    title: 'Executive Compensation & C-Suite Pay Structure',
    filename: 'CEO_Compensation_Structure.pdf',
    department: 'MANAGEMENT',
    classification: 'HIGHLY CONFIDENTIAL',
    owner: 'Board Compensation Committee',
    pages: 12,
    chunksCount: 48,
    lastUpdated: '2026-10-02',
    fileSize: '1.9 MB',
    fileType: 'PDF',
    status: 'INDEXED',
    allowedRoles: ['ADMIN'], // Strictly ADMIN
    minClearance: 'Level 3',
    tenantId: 'tenant-acme-corp',
    summary: 'RESTRICTED: CEO base compensation ($750,000 base + 150% target incentive), executive equity options vesting schedule, Golden parachute provisions, and annual executive bonus pools.',
    sampleChunks: [
      {
        id: 'chunk-ceo-01',
        chunkIndex: 1,
        pageNumber: 1,
        section: 'Chief Executive Officer Salary & Incentive Structure',
        tokenCount: 270,
        classification: 'HIGHLY CONFIDENTIAL',
        allowedRoles: ['ADMIN'],
        minClearance: 'Level 3',
        content: 'CEO compensation schedule approved by board: Annual base compensation of $750,000 paid bi-weekly, with 150% target short-term bonus contingent upon EBITDA targets. Performance stock units (PSUs) valued at $3.2M vest over a 4-year schedule with 2-year cliff.',
      },
    ],
  },
];

class DocumentService {
  private documents: EnterpriseDocument[] = [...INITIAL_DOCUMENTS];
  private listeners: Array<() => void> = [];

  getDocuments(): EnterpriseDocument[] {
    return this.documents;
  }

  getDocumentById(id: string): EnterpriseDocument | undefined {
    return this.documents.find(d => d.id === id);
  }

  updateDocumentPermissions(
    documentId: string,
    allowedRoles: Role[],
    minClearance: ClearanceLevel,
    classification?: DocumentClassification
  ): EnterpriseDocument | undefined {
    const docIndex = this.documents.findIndex(d => d.id === documentId);
    if (docIndex >= 0) {
      this.documents[docIndex] = {
        ...this.documents[docIndex],
        allowedRoles,
        minClearance,
        classification: classification || this.documents[docIndex].classification,
        lastUpdated: new Date().toISOString().split('T')[0],
      };
      this.notify();
      return this.documents[docIndex];
    }
    return undefined;
  }

  addDocument(doc: Omit<EnterpriseDocument, 'id'>): EnterpriseDocument {
    const newDoc: EnterpriseDocument = {
      ...doc,
      id: `doc-${Date.now()}`,
    };
    this.documents.unshift(newDoc);
    this.notify();
    return newDoc;
  }

  subscribe(listener: () => void): () => void {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  private notify(): void {
    this.listeners.forEach(l => l());
  }
}

export const documentService = new DocumentService();
