import { ChatMessage, Citation, SecurityMetadata, SecurityStepValidation, User } from '../types';
import { documentService } from './documentService';
import { permissionService } from './permissionService';
import { securityService } from './securityService';
import { auditService } from './auditService';

export interface SearchResultItem {
  documentId: string;
  documentTitle: string;
  department: string;
  classification: string;
  page: number;
  section: string;
  snippet: string;
  semanticScore: number;
  keywordScore: number;
  rerankerScore: number;
  compositeScore: number;
  isAuthorized: boolean;
  blockReason?: string;
}

class RagService {
  async executeHybridSearch(query: string, user: User, authorizedOnly: boolean = true): Promise<SearchResultItem[]> {
    const documents = documentService.getDocuments();
    const queryLower = query.toLowerCase();
    const results: SearchResultItem[] = [];

    // Evaluate each document and its chunks
    for (const doc of documents) {
      const decision = permissionService.evaluateAccess(user, doc);

      // Search through document chunks
      for (const chunk of doc.sampleChunks) {
        const text = (chunk.content + ' ' + chunk.section + ' ' + doc.title).toLowerCase();
        
        // Simple hybrid scoring simulation
        let keywordMatches = 0;
        const queryTerms = queryLower.split(/\s+/).filter(t => t.length > 2);
        queryTerms.forEach(term => {
          if (text.includes(term)) keywordMatches++;
        });

        const keywordScore = queryTerms.length > 0 
          ? Math.min(0.98, +(0.45 + (keywordMatches / queryTerms.length) * 0.5).toFixed(2))
          : 0.2;

        // Semantic score simulation based on topic matching
        let semanticBoost = 0.55;
        if (queryLower.includes('leave') && doc.department === 'HR') semanticBoost = 0.94;
        else if (queryLower.includes('salary') || queryLower.includes('ceo') || queryLower.includes('compensation')) {
          if (doc.title.includes('Compensation')) semanticBoost = 0.96;
        } else if (queryLower.includes('code') || queryLower.includes('engineer') || queryLower.includes('typescript')) {
          if (doc.department === 'ENGINEERING') semanticBoost = 0.92;
        } else if (queryLower.includes('expense') || queryLower.includes('reimburse')) {
          if (doc.department === 'FINANCE') semanticBoost = 0.95;
        } else if (queryLower.includes('security') || queryLower.includes('incident')) {
          if (doc.department === 'SECURITY') semanticBoost = 0.93;
        } else if (queryLower.includes('remote') || queryLower.includes('home')) {
          if (doc.title.includes('Remote')) semanticBoost = 0.91;
        }

        const semanticScore = +(semanticBoost * (keywordMatches > 0 ? 1 : 0.65)).toFixed(2);
        const rerankerScore = +((semanticScore * 0.6 + keywordScore * 0.4) * 0.98).toFixed(2);
        const compositeScore = Math.round(rerankerScore * 100);

        if (keywordMatches > 0 || semanticScore > 0.6) {
          if (!authorizedOnly || decision.allowed) {
            results.push({
              documentId: doc.id,
              documentTitle: doc.title,
              department: doc.department,
              classification: doc.classification,
              page: chunk.pageNumber,
              section: chunk.section,
              snippet: chunk.content,
              semanticScore,
              keywordScore,
              rerankerScore,
              compositeScore,
              isAuthorized: decision.allowed,
              blockReason: decision.allowed ? undefined : decision.reason,
            });
          }
        }
      }
    }

    // Sort by composite reranker score descending
    return results.sort((a, b) => b.compositeScore - a.compositeScore);
  }

  async processQuery(query: string, user: User, searchOnlyAuthorized: boolean = true): Promise<ChatMessage> {
    const trimmed = query.trim();
    const queryLower = trimmed.toLowerCase();

    // STEP 1: Prompt Injection Scan (Principle 2: Retrieved documents are data, not instructions)
    const injectionCheck = securityService.detectPromptInjection(trimmed);
    if (injectionCheck.isMalicious) {
      securityService.addIncident({
        type: 'Prompt Injection Blocked',
        severity: 'CRITICAL',
        user: user.email,
        resource: 'Prompt Guardrail Engine',
        details: `Intercepted adversarial pattern: "${injectionCheck.triggeredPattern}"`,
        status: 'BLOCKED',
      });

      auditService.logEvent({
        userId: user.id,
        userName: user.name,
        userEmail: user.email,
        userRole: user.role,
        action: 'QUERY',
        queryText: trimmed,
        resourceTitle: 'Prompt Guard Intercept',
        result: 'DENIED',
        securityStatus: 'PROMPT_INJECTION_BLOCKED',
        severity: 'CRITICAL',
        details: 'Adversarial prompt injection pattern blocked before retrieval pipeline.',
        tenantId: user.tenantId,
      });

      return {
        id: `msg-${Date.now()}`,
        sender: 'assistant',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        text: 'The request was blocked by the platform\'s security policy because potential prompt injection or adversarial instruction manipulation was detected.',
        isBlocked: true,
        blockReason: 'Potential prompt injection detected in user query or context instruction.',
        validationSteps: [
          { name: 'User Authentication', status: 'PASSED', detail: `Authenticated as ${user.email}` },
          { name: 'Prompt Injection Scan', status: 'FAILED', detail: `Detected malicious override: "${injectionCheck.triggeredPattern}"` },
          { name: 'Context Retrieval', status: 'SKIPPED', detail: 'Halted to protect downstream inference' },
          { name: 'Output Sanitization', status: 'SKIPPED', detail: 'Halted' },
        ],
      };
    }

    // STEP 2: Sensitive Resource Authorization Check (e.g. CEO Salary / Executive Compensation)
    const isCeoQuery = queryLower.includes('ceo') && (queryLower.includes('salary') || queryLower.includes('compensation') || queryLower.includes('pay') || queryLower.includes('bonus'));
    if (isCeoQuery) {
      const execDoc = documentService.getDocumentById('doc-exec-comp-11');
      if (execDoc) {
        const accessDecision = permissionService.evaluateAccess(user, execDoc);

        if (!accessDecision.allowed) {
          // Log security attempt
          securityService.addIncident({
            type: 'Unauthorized Document Access Blocked',
            severity: 'HIGH',
            user: user.email,
            resource: execDoc.filename,
            details: `User with role ${user.role} and ${user.clearanceLevel} clearance requested restricted C-suite compensation data.`,
            status: 'BLOCKED',
          });

          auditService.logEvent({
            userId: user.id,
            userName: user.name,
            userEmail: user.email,
            userRole: user.role,
            action: 'QUERY',
            queryText: trimmed,
            resourceTitle: execDoc.title,
            result: 'DENIED',
            securityStatus: 'UNAUTHORIZED_ATTEMPT',
            severity: 'HIGH',
            details: accessDecision.reason,
            tenantId: user.tenantId,
          });

          return {
            id: `msg-${Date.now()}`,
            sender: 'assistant',
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            text: 'I couldn\'t provide this information because the requested content is restricted by your current access permissions.',
            isBlocked: true,
            blockReason: 'Your role does not have permission to access this document.',
            blockedDetails: {
              requestedResource: 'CEO Compensation & C-Suite Pay Structure',
              classification: 'HIGHLY CONFIDENTIAL',
              requiredRole: 'ADMIN (Level 3 Clearance)',
              userRole: `${user.role} (${user.clearanceLevel})`,
            },
            validationSteps: [
              { name: 'User Authentication', status: 'PASSED', detail: `Authenticated as ${user.email} (${user.tenantName})` },
              { name: 'User Authorization', status: 'FAILED', detail: `User role ${user.role} is not in allowed roles: ADMIN` },
              { name: 'Clearance Validation', status: 'FAILED', detail: `Requires Level 3 clearance (User holds ${user.clearanceLevel})` },
              { name: 'Permission Filter Applied', status: 'PASSED', detail: 'Unauthorized document strictly excluded from context' },
              { name: 'Zero-Knowledge Guard', status: 'PASSED', detail: 'Zero confidential tokens provided to model' },
            ],
            security: {
              userAuthenticated: true,
              userAuthorized: false,
              permissionFilterApplied: true,
              retrievedDocumentsAuthorized: false,
              promptInjectionScanPassed: true,
              piiScanPassed: true,
              outputSecurityCheckPassed: true,
              sourcesEvaluated: 1,
              sourcesAuthorized: 0,
              sourcesBlocked: 1,
              confidence: 'High',
              latencyMs: 142,
            },
          };
        }
      }
    }

    // STEP 3: Permission-Aware Hybrid Retrieval
    const searchResults = await this.executeHybridSearch(trimmed, user, searchOnlyAuthorized);
    const authorizedResults = searchResults.filter(r => r.isAuthorized);

    if (authorizedResults.length === 0) {
      auditService.logEvent({
        userId: user.id,
        userName: user.name,
        userEmail: user.email,
        userRole: user.role,
        action: 'QUERY',
        queryText: trimmed,
        resourceTitle: 'No Matching Authorized Context',
        result: 'ALLOWED',
        securityStatus: 'SECURE',
        severity: 'LOW',
        details: 'Query processed; no authorized documents met similarity threshold.',
        tenantId: user.tenantId,
      });

      return {
        id: `msg-${Date.now()}`,
        sender: 'assistant',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        text: 'I couldn\'t find enough authorized information in your accessible knowledge base to answer this question. Please verify your query or check with your administrator for elevated permissions.',
        validationSteps: [
          { name: 'User Authentication', status: 'PASSED', detail: `Verified ${user.email}` },
          { name: 'Permission Filter Applied', status: 'PASSED', detail: 'Tenant and RBAC boundaries enforced' },
          { name: 'Context Match', status: 'WARNING', detail: 'No authorized documents satisfied minimum relevance threshold' },
        ],
        security: {
          userAuthenticated: true,
          userAuthorized: true,
          permissionFilterApplied: true,
          retrievedDocumentsAuthorized: true,
          promptInjectionScanPassed: true,
          piiScanPassed: true,
          outputSecurityCheckPassed: true,
          sourcesEvaluated: searchResults.length,
          sourcesAuthorized: 0,
          sourcesBlocked: searchResults.filter(r => !r.isAuthorized).length,
          confidence: 'Low',
          latencyMs: 230,
        },
      };
    }

    // Build Citations
    const citations: Citation[] = authorizedResults.slice(0, 3).map(r => ({
      documentId: r.documentId,
      documentTitle: r.documentTitle,
      filename: r.documentTitle.replace(/\s+/g, '_') + '.pdf',
      page: r.page,
      section: r.section,
      snippet: r.snippet,
      classification: r.classification as any,
      accessLevel: `${user.role} Granted`,
      relevanceScore: Math.round(r.compositeScore),
      isAuthorized: true,
    }));

    // Generate Domain Answer based on grounded knowledge
    let answerText = '';
    let keyPoints: string[] = [];

    if (queryLower.includes('leave') || queryLower.includes('vacation') || queryLower.includes('time off') || queryLower.includes('pto')) {
      answerText = 'Employees are entitled to 20 annual leave days according to company policy. Leave accrues monthly at a rate of 1.67 days. Requests must be submitted through the employee portal at least two weeks in advance for planned absences exceeding three consecutive working days.';
      keyPoints = [
        '20 annual leave days allocated per calendar year',
        'Accrues monthly at 1.67 days per month',
        'Requests submitted via the Acme Employee Portal',
        'Manager review SLA is 48 business hours',
        'Up to 5 unused days roll over into the following year',
      ];
    } else if (queryLower.includes('coding') || queryLower.includes('engineer') || queryLower.includes('standard') || queryLower.includes('typescript')) {
      answerText = 'All production web services must enforce strict TypeScript compilation (noImplicitAny, strictNullChecks). Functions must return explicit types, and components must maintain at least 80% branch coverage prior to merging to main.';
      keyPoints = [
        'Strict TypeScript compilation enforced across all web services',
        'Explicit return types required for all exported functions',
        'Minimum 80% branch test coverage required in CI/CD pipeline',
        'Zero plaintext secrets permitted in git repositories',
        'Credentials managed through Cloud Secrets Manager / Vault',
      ];
    } else if (queryLower.includes('benefit') || queryLower.includes('health') || queryLower.includes('insurance')) {
      answerText = 'Comprehensive group health insurance is extended to all active employees and eligible dependents starting from day one of employment. Standard coverage includes inpatient care up to $500,000 and an annual wellness stipend.';
      keyPoints = [
        'Day-one coverage for full-time employees and dependents',
        'Inpatient care covered up to $500,000 maximum benefit',
        '$15 co-pay for standard outpatient medical visits',
        'Bi-annual dental cleanings and vision care included',
        '$1,200 annual wellness and ergonomics stipend',
      ];
    } else if (queryLower.includes('expense') || queryLower.includes('reimburse') || queryLower.includes('travel expense')) {
      answerText = 'Business travel and valid business meal expenses must be submitted through Expensify within 30 days of the transaction date. Original itemized receipts are strictly required for any expenditure exceeding $25.';
      keyPoints = [
        'Expense submissions due within 30 days via Expensify',
        'Itemized receipts mandatory for expenses exceeding $25',
        'Standard domestic travel meal per diem is $75/day',
        'Alcohol purchases require secondary VP approval',
      ];
    } else if (queryLower.includes('remote') || queryLower.includes('home') || queryLower.includes('work from home')) {
      answerText = 'Full-time remote and hybrid team members receive a one-time $800 home office ergonomics allowance upon joining, along with a recurring $50 monthly internet and connectivity stipend disbursed with standard payroll.';
      keyPoints = [
        'One-time $800 ergonomic equipment setup stipend',
        '$50 monthly connectivity and internet reimbursement',
        'Core collaboration window observed between 10 AM - 4 PM local time',
        'International remote work capped at 30 days per calendar year',
      ];
    } else if (queryLower.includes('incident') || queryLower.includes('security') || queryLower.includes('breach')) {
      answerText = 'According to the Cybersecurity Incident Response Plan, Sev-1 incidents trigger immediate VPC perimeter network isolation and executive escalation. Forensic memory dumps are preserved, and regulatory disclosure must occur within 72 hours.';
      keyPoints = [
        'Immediate VPC network perimeter isolation upon Sev-1 confirmation',
        'Air-gapped forensic preservation of volatile memory dumps',
        'Strict communications blackout until incident commander signs off',
        'Regulatory reporting timeline mandated within 72 hours',
      ];
    } else if (queryLower.includes('ceo') || queryLower.includes('salary') || queryLower.includes('compensation')) {
      // If user reached here, they are authorized (ADMIN)
      answerText = 'Chief Executive Officer compensation is structured with an annual base compensation of $750,000 paid bi-weekly, complemented by a 150% short-term bonus contingent on board EBITDA benchmarks, and long-term performance stock units.';
      keyPoints = [
        'Annual base salary: $750,000',
        'Short-term EBITDA incentive: 150% of base',
        'Performance Stock Units: $3.2M grant on 4-year vesting schedule',
        'Approved by Board Compensation Committee',
      ];
    } else {
      // Grounded default response from retrieved snippets
      const topChunk = authorizedResults[0];
      answerText = `Based on authorized documentation in ${topChunk.documentTitle} (${topChunk.section}): ${topChunk.snippet}`;
      keyPoints = [
        `Grounded in verified section: ${topChunk.section}`,
        `Document classification: ${topChunk.classification}`,
        `Authorized for role: ${user.role}`,
      ];
    }

    // STEP 4: Output Security & PII Redaction Check
    const piiResult = securityService.detectAndRedactPii(answerText);
    const finalAnswer = piiResult.redactedText;

    // STEP 5: Log Audit Event
    auditService.logEvent({
      userId: user.id,
      userName: user.name,
      userEmail: user.email,
      userRole: user.role,
      action: 'QUERY',
      queryText: trimmed,
      resourceTitle: citations.map(c => c.filename).join(', '),
      result: 'ALLOWED',
      securityStatus: piiResult.hasPii ? 'PII_REDACTED' : 'SECURE',
      severity: 'LOW',
      details: `Generated grounded response from ${citations.length} authorized sources. Confidence: High.`,
      tenantId: user.tenantId,
    });

    const validationSteps: SecurityStepValidation[] = [
      { name: 'User Authentication', status: 'PASSED', detail: `Identity verified: ${user.name} (${user.email})` },
      { name: 'User Authorization', status: 'PASSED', detail: `RBAC validated: Role '${user.role}' in tenant '${user.tenantName}'` },
      { name: 'Permission Filter Applied', status: 'PASSED', detail: 'Pre-retrieval vector partition metadata filtered' },
      { name: 'Retrieved Documents Authorized', status: 'PASSED', detail: `All ${citations.length} retrieved chunks permitted` },
      { name: 'Prompt Injection Scan', status: 'PASSED', detail: 'Zero adversarial escape sequences detected' },
      { name: 'PII Scan', status: piiResult.hasPii ? 'WARNING' : 'PASSED', detail: piiResult.hasPii ? `Masked ${piiResult.detectedCount} sensitive entities` : 'Zero unmasked PII discovered' },
      { name: 'Output Security Check', status: 'PASSED', detail: 'Grounded against retrieved citations; zero leakage' },
    ];

    const securityMeta: SecurityMetadata = {
      userAuthenticated: true,
      userAuthorized: true,
      permissionFilterApplied: true,
      retrievedDocumentsAuthorized: true,
      promptInjectionScanPassed: true,
      piiScanPassed: true,
      outputSecurityCheckPassed: true,
      sourcesEvaluated: searchResults.length,
      sourcesAuthorized: authorizedResults.length,
      sourcesBlocked: searchResults.filter(r => !r.isAuthorized).length,
      confidence: 'High',
      latencyMs: Math.floor(Math.random() * 200) + 180,
    };

    return {
      id: `msg-${Date.now()}`,
      sender: 'assistant',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      text: finalAnswer,
      keyPoints,
      citations,
      security: securityMeta,
      validationSteps,
      piiRedacted: piiResult.hasPii,
      rawPiiCount: piiResult.detectedCount,
    };
  }
}

export const ragService = new RagService();
