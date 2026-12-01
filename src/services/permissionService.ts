import { Role, User, EnterpriseDocument, ClearanceLevel } from '../types';

export interface ResourcePermission {
  resourceKey: string;
  resourceName: string;
  description: string;
  category: string;
  rolesAllowed: Record<Role, boolean>;
}

// Initial Permission Matrix as requested in prompt:
// | Resource | Admin | HR | Finance | Manager | Engineer | Employee |
// | Documents | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
// | HR Records | ✓ | ✓ | ✕ | ✕ | ✕ | ✕ |
// | Finance | ✓ | ✕ | ✓ | ✕ | ✕ | ✕ |
// | Engineering | ✓ | ✕ | ✕ | ✓ | ✓ | ✓ |
// | Management | ✓ | ✕ | ✕ | ✓ | ✕ | ✕ |
export const INITIAL_RESOURCE_PERMISSIONS: ResourcePermission[] = [
  {
    resourceKey: 'general_documents',
    resourceName: 'General Documents & Handbooks',
    description: 'Workplace conduct, employee handbook, benefits, company-wide announcements',
    category: 'General',
    rolesAllowed: {
      ADMIN: true,
      HR: true,
      FINANCE: true,
      MANAGER: true,
      ENGINEER: true,
      EMPLOYEE: true,
    },
  },
  {
    resourceKey: 'hr_records',
    resourceName: 'HR Records & Personnel Policies',
    description: 'Leave approvals, performance appraisals, internal grievance proceedings',
    category: 'Human Resources',
    rolesAllowed: {
      ADMIN: true,
      HR: true,
      FINANCE: false,
      MANAGER: false,
      ENGINEER: false,
      EMPLOYEE: false,
    },
  },
  {
    resourceKey: 'finance_records',
    resourceName: 'Corporate Finance & Ledgers',
    description: 'Financial budgets, tax filings, corporate expense reimbursements, vendor contracts',
    category: 'Finance',
    rolesAllowed: {
      ADMIN: true,
      HR: false,
      FINANCE: true,
      MANAGER: false,
      ENGINEER: false,
      EMPLOYEE: false,
    },
  },
  {
    resourceKey: 'engineering_docs',
    resourceName: 'Engineering & Source Architecture',
    description: 'Architecture diagrams, coding guidelines, CI/CD pipeline triggers, vector schema',
    category: 'Engineering',
    rolesAllowed: {
      ADMIN: true,
      HR: false,
      FINANCE: false,
      MANAGER: true,
      ENGINEER: true,
      EMPLOYEE: true,
    },
  },
  {
    resourceKey: 'management_records',
    resourceName: 'Executive & Management Strategy',
    description: 'Board memos, M&A pipelines, C-suite executive compensation and bonuses',
    category: 'Executive Management',
    rolesAllowed: {
      ADMIN: true,
      HR: false,
      FINANCE: false,
      MANAGER: true,
      ENGINEER: false,
      EMPLOYEE: false,
    },
  },
  {
    resourceKey: 'security_audit',
    resourceName: 'Security Ops & Incident Response',
    description: 'Zero trust network topology, forensic IR runbooks, vulnerability assessments',
    category: 'Security',
    rolesAllowed: {
      ADMIN: true,
      HR: false,
      FINANCE: false,
      MANAGER: true,
      ENGINEER: true,
      EMPLOYEE: false,
    },
  },
];

export interface AccessDecision {
  allowed: boolean;
  reason: string;
  details: {
    tenantMatch: boolean;
    roleMatch: boolean;
    clearanceMatch: boolean;
    userClearance: ClearanceLevel;
    requiredClearance: ClearanceLevel;
    userRole: Role;
    allowedRoles: Role[];
  };
  policyType: 'RBAC' | 'ABAC' | 'TENANT_ISOLATION';
}

const CLEARANCE_HIERARCHY: Record<ClearanceLevel, number> = {
  'Level 1': 1,
  'Level 2': 2,
  'Level 3': 3,
};

class PermissionService {
  private permissions: ResourcePermission[] = [...INITIAL_RESOURCE_PERMISSIONS];
  private listeners: Array<() => void> = [];

  getPermissions(): ResourcePermission[] {
    return this.permissions;
  }

  togglePermission(resourceKey: string, role: Role): void {
    const idx = this.permissions.findIndex(p => p.resourceKey === resourceKey);
    if (idx >= 0) {
      this.permissions[idx].rolesAllowed[role] = !this.permissions[idx].rolesAllowed[role];
      this.notify();
    }
  }

  evaluateAccess(user: User, doc: EnterpriseDocument): AccessDecision {
    // 1. Strict Tenant Isolation (Principle 6)
    if (user.tenantId !== doc.tenantId) {
      return {
        allowed: false,
        reason: `Cross-tenant boundary violation: User tenant (${user.tenantId}) does not match resource tenant (${doc.tenantId})`,
        policyType: 'TENANT_ISOLATION',
        details: {
          tenantMatch: false,
          roleMatch: doc.allowedRoles.includes(user.role),
          clearanceMatch: CLEARANCE_HIERARCHY[user.clearanceLevel] >= CLEARANCE_HIERARCHY[doc.minClearance],
          userClearance: user.clearanceLevel,
          requiredClearance: doc.minClearance,
          userRole: user.role,
          allowedRoles: doc.allowedRoles,
        },
      };
    }

    // 2. Role-Based Access Control (RBAC)
    const roleAllowed = doc.allowedRoles.includes(user.role);

    // 3. Attribute-Based Access Control (ABAC: Clearance Level)
    const userClearanceRank = CLEARANCE_HIERARCHY[user.clearanceLevel];
    const docClearanceRank = CLEARANCE_HIERARCHY[doc.minClearance];
    const clearanceAllowed = userClearanceRank >= docClearanceRank;

    if (!roleAllowed) {
      return {
        allowed: false,
        reason: `Role '${user.role}' is not authorized to access '${doc.title}'. Required roles: ${doc.allowedRoles.join(', ')}`,
        policyType: 'RBAC',
        details: {
          tenantMatch: true,
          roleMatch: false,
          clearanceMatch: clearanceAllowed,
          userClearance: user.clearanceLevel,
          requiredClearance: doc.minClearance,
          userRole: user.role,
          allowedRoles: doc.allowedRoles,
        },
      };
    }

    if (!clearanceAllowed) {
      return {
        allowed: false,
        reason: `Security clearance insufficiency: User holds ${user.clearanceLevel}, but document requires ${doc.minClearance}`,
        policyType: 'ABAC',
        details: {
          tenantMatch: true,
          roleMatch: true,
          clearanceMatch: false,
          userClearance: user.clearanceLevel,
          requiredClearance: doc.minClearance,
          userRole: user.role,
          allowedRoles: doc.allowedRoles,
        },
      };
    }

    return {
      allowed: true,
      reason: `Access Granted: User has verified role '${user.role}' and sufficient clearance '${user.clearanceLevel}' for tenant '${user.tenantId}'`,
      policyType: 'ABAC',
      details: {
        tenantMatch: true,
        roleMatch: true,
        clearanceMatch: true,
        userClearance: user.clearanceLevel,
        requiredClearance: doc.minClearance,
        userRole: user.role,
        allowedRoles: doc.allowedRoles,
      },
    };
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

export const permissionService = new PermissionService();
