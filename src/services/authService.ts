import { User, TenantId } from '../types';

export const DEMO_USERS: User[] = [
  {
    id: 'user-reena-01',
    name: 'Reena Sri',
    email: 'reena@company.com',
    role: 'EMPLOYEE',
    department: 'ENGINEERING',
    clearanceLevel: 'Level 2',
    tenantId: 'tenant-acme-corp',
    tenantName: 'Acme Enterprise Technologies',
    status: 'ACTIVE',
    lastActive: 'Just now',
  },
  {
    id: 'user-arjun-02',
    name: 'Arjun Rao',
    email: 'arjun@company.com',
    role: 'HR',
    department: 'HR',
    clearanceLevel: 'Level 2',
    tenantId: 'tenant-acme-corp',
    tenantName: 'Acme Enterprise Technologies',
    status: 'ACTIVE',
    lastActive: '5m ago',
  },
  {
    id: 'user-priya-03',
    name: 'Priya Sharma',
    email: 'priya@company.com',
    role: 'ADMIN',
    department: 'MANAGEMENT',
    clearanceLevel: 'Level 3',
    tenantId: 'tenant-acme-corp',
    tenantName: 'Acme Enterprise Technologies',
    status: 'ACTIVE',
    lastActive: '12m ago',
  },
  {
    id: 'user-rahul-04',
    name: 'Rahul Verma',
    email: 'rahul@company.com',
    role: 'FINANCE',
    department: 'FINANCE',
    clearanceLevel: 'Level 2',
    tenantId: 'tenant-acme-corp',
    tenantName: 'Acme Enterprise Technologies',
    status: 'ACTIVE',
    lastActive: '1h ago',
  },
  {
    id: 'user-ananya-05',
    name: 'Ananya Reddy',
    email: 'ananya@company.com',
    role: 'MANAGER',
    department: 'ENGINEERING',
    clearanceLevel: 'Level 2',
    tenantId: 'tenant-acme-corp',
    tenantName: 'Acme Enterprise Technologies',
    status: 'ACTIVE',
    lastActive: '23m ago',
  },
];

class AuthService {
  private currentUser: User = DEMO_USERS[0]; // Default: Reena Sri
  private isAuthenticated: boolean = true;
  private listeners: Array<() => void> = [];

  getCurrentUser(): User {
    return this.currentUser;
  }

  isLoggedIn(): boolean {
    return this.isAuthenticated;
  }

  setCurrentUser(user: User): void {
    this.currentUser = user;
    this.isAuthenticated = true;
    this.notify();
  }

  switchUserById(userId: string): User | undefined {
    const found = DEMO_USERS.find(u => u.id === userId);
    if (found) {
      this.currentUser = found;
      this.isAuthenticated = true;
      this.notify();
      return found;
    }
    return undefined;
  }

  login(email: string): boolean {
    const found = DEMO_USERS.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (found) {
      this.currentUser = found;
    } else {
      // Create guest session as employee
      this.currentUser = {
        id: `user-${Date.now()}`,
        name: email.split('@')[0],
        email,
        role: 'EMPLOYEE',
        department: 'ENGINEERING',
        clearanceLevel: 'Level 1',
        tenantId: 'tenant-acme-corp',
        tenantName: 'Acme Enterprise Technologies',
        status: 'ACTIVE',
        lastActive: 'Just now',
      };
    }
    this.isAuthenticated = true;
    this.notify();
    return true;
  }

  logout(): void {
    this.isAuthenticated = false;
    this.notify();
  }

  switchTenant(tenantId: TenantId, tenantName: string): void {
    this.currentUser = {
      ...this.currentUser,
      tenantId,
      tenantName,
    };
    this.notify();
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

export const authService = new AuthService();
