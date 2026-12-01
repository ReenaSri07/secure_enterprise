import React, { useState } from 'react';
import { User, TenantId } from '../../types';
import { authService, DEMO_USERS } from '../../services/authService';
import { Shield, ChevronDown, Check, Building2, UserCheck } from 'lucide-react';

interface Props {
  currentUser: User;
  activePage: string;
  onNavigate: (page: string) => void;
}

export const Navbar: React.FC<Props> = ({ currentUser, activePage, onNavigate }) => {
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showTenantMenu, setShowTenantMenu] = useState(false);

  const formatPageTitle = (page: string) => {
    switch (page) {
      case 'dashboard': return 'Executive Dashboard';
      case 'chat': return 'AI Knowledge Assistant';
      case 'documents': return 'Enterprise Documents';
      case 'search': return 'Hybrid Knowledge Search';
      case 'users': return 'User Directory & Access';
      case 'roles': return 'RBAC & ABAC Matrix';
      case 'security': return 'Security Center';
      case 'audit': return 'Audit Logs & Governance';
      case 'evaluation': return 'RAG Evaluation & Quality';
      case 'security-testing': return 'Security Testing Center';
      case 'analytics': return 'Usage & Latency Analytics';
      case 'architecture': return 'Architecture & Pipeline';
      case 'settings': return 'Platform Settings';
      default: return page;
    }
  };

  const handleSwitchUser = (userId: string) => {
    authService.switchUserById(userId);
    setShowUserMenu(false);
  };

  const handleSwitchTenant = (tenantId: TenantId, tenantName: string) => {
    authService.switchTenant(tenantId, tenantName);
    setShowTenantMenu(false);
  };

  return (
    <header className="h-14 border-b border-slate-800 bg-slate-950/80 backdrop-blur-md px-6 flex items-center justify-between z-20 sticky top-0">
      {/* Zone 1: Breadcrumb */}
      <div className="flex items-center gap-2 text-sm">
        <span className="text-slate-400 font-medium cursor-pointer hover:text-slate-200 transition-colors" onClick={() => onNavigate('dashboard')}>
          Aegis RAG
        </span>
        <span className="text-slate-600">/</span>
        <span className="text-slate-200 font-semibold">
          {formatPageTitle(activePage)}
        </span>
      </div>

      {/* Zone 2: Right Actions & Role Quick-Switcher */}
      <div className="flex items-center gap-3">
        {/* Tenant Selector */}
        <div className="relative">
          <button
            onClick={() => { setShowTenantMenu(!showTenantMenu); setShowUserMenu(false); }}
            className="flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-slate-300 hover:text-white bg-slate-900 border border-slate-800 rounded-md transition-colors"
            title="Active Organization Tenant"
          >
            <Building2 size={13} className="text-indigo-400" />
            <span className="max-w-[140px] truncate">{currentUser.tenantName.split(' ')[0]}</span>
            <ChevronDown size={12} className="text-slate-500" />
          </button>

          {showTenantMenu && (
            <div className="absolute right-0 mt-2 w-64 bg-slate-900 border border-slate-800 rounded-lg shadow-xl py-1.5 z-50">
              <div className="px-3 py-1.5 text-xs font-semibold text-slate-400 uppercase tracking-wider border-b border-slate-800">
                Organization Tenants (Isolated)
              </div>
              <button
                onClick={() => handleSwitchTenant('tenant-acme-corp', 'Acme Enterprise Technologies')}
                className="w-full text-left px-3 py-2 text-xs flex items-center justify-between text-slate-200 hover:bg-slate-800/80 transition-colors"
              >
                <div>
                  <div className="font-medium">Acme Enterprise Technologies</div>
                  <div className="text-slate-400 text-[10px] font-mono">tenant-acme-corp</div>
                </div>
                {currentUser.tenantId === 'tenant-acme-corp' && <Check size={14} className="text-indigo-400" />}
              </button>
              <button
                onClick={() => handleSwitchTenant('tenant-apex-global', 'Apex Global Industries')}
                className="w-full text-left px-3 py-2 text-xs flex items-center justify-between text-slate-200 hover:bg-slate-800/80 transition-colors"
              >
                <div>
                  <div className="font-medium">Apex Global Industries</div>
                  <div className="text-slate-400 text-[10px] font-mono">tenant-apex-global</div>
                </div>
                {currentUser.tenantId === 'tenant-apex-global' && <Check size={14} className="text-indigo-400" />}
              </button>
              <button
                onClick={() => handleSwitchTenant('tenant-omega-labs', 'Omega Labs Security')}
                className="w-full text-left px-3 py-2 text-xs flex items-center justify-between text-slate-200 hover:bg-slate-800/80 transition-colors"
              >
                <div>
                  <div className="font-medium">Omega Labs Security</div>
                  <div className="text-slate-400 text-[10px] font-mono">tenant-omega-labs</div>
                </div>
                {currentUser.tenantId === 'tenant-omega-labs' && <Check size={14} className="text-indigo-400" />}
              </button>
            </div>
          )}
        </div>

        {/* Demo User Switcher - Live Simulation */}
        <div className="relative">
          <button
            onClick={() => { setShowUserMenu(!showUserMenu); setShowTenantMenu(false); }}
            className="flex items-center gap-2 px-2.5 py-1 text-xs font-medium bg-indigo-950/40 text-indigo-200 border border-indigo-800/50 rounded-md hover:bg-indigo-900/40 transition-colors"
            title="Simulate permissions as different user roles"
          >
            <UserCheck size={13} className="text-indigo-400" />
            <span>Role: <strong className="text-white">{currentUser.role}</strong> ({currentUser.name})</span>
            <ChevronDown size={12} className="text-indigo-400" />
          </button>

          {showUserMenu && (
            <div className="absolute right-0 mt-2 w-72 bg-slate-900 border border-slate-800 rounded-lg shadow-xl py-1.5 z-50">
              <div className="px-3 py-1.5 text-xs font-semibold text-slate-400 uppercase tracking-wider border-b border-slate-800">
                Switch Role Persona (Test Access)
              </div>
              {DEMO_USERS.map(user => (
                <button
                  key={user.id}
                  onClick={() => handleSwitchUser(user.id)}
                  className={`w-full text-left px-3 py-2 text-xs flex items-center justify-between transition-colors ${
                    user.id === currentUser.id ? 'bg-indigo-950/60 text-white' : 'text-slate-300 hover:bg-slate-800/80'
                  }`}
                >
                  <div>
                    <div className="font-semibold flex items-center gap-1.5">
                      {user.name}
                      <span className="text-[10px] font-mono px-1.5 py-0.2 bg-slate-800 text-slate-300 rounded">
                        {user.role}
                      </span>
                    </div>
                    <div className="text-slate-400 text-[11px]">
                      {user.department} · {user.clearanceLevel}
                    </div>
                  </div>
                  {user.id === currentUser.id && <Check size={14} className="text-indigo-400" />}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Security Status Indicator */}
        <div className="hidden lg:flex items-center gap-1.5 px-2.5 py-1 text-xs font-mono text-emerald-400 bg-emerald-950/30 border border-emerald-900/40 rounded-md">
          <Shield size={12} className="text-emerald-400" />
          <span>ZERO TRUST ENFORCED</span>
        </div>
      </div>
    </header>
  );
};
