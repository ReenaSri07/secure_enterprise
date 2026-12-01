import React, { useState, useEffect } from 'react';
import { Role, ClearanceLevel } from '../../types';
import { permissionService, ResourcePermission } from '../../services/permissionService';
import { auditService } from '../../services/auditService';
import { authService } from '../../services/authService';
import {
  KeyRound,
  Check,
  X,
  Shield,
  Layers,
  Sparkles,
  Sliders,
  CheckCircle2,
  XCircle,
  HelpCircle,
  RefreshCw,
} from 'lucide-react';

const ROLES: Role[] = ['ADMIN', 'HR', 'FINANCE', 'MANAGER', 'ENGINEER', 'EMPLOYEE'];

export const RolesPermissionsView: React.FC = () => {
  const [permissions, setPermissions] = useState<ResourcePermission[]>(permissionService.getPermissions());

  // ABAC Simulator States
  const [simRole, setSimRole] = useState<Role>('ENGINEER');
  const [simDept, setSimDept] = useState('AI');
  const [simLocation, setSimLocation] = useState('Hyderabad');
  const [simClearance, setSimClearance] = useState<ClearanceLevel>('Level 2');

  const [docDept, setDocDept] = useState('AI');
  const [docClass, setDocClass] = useState('CONFIDENTIAL');
  const [docRequiredClearance, setDocRequiredClearance] = useState<ClearanceLevel>('Level 2');

  useEffect(() => {
    const unsub = permissionService.subscribe(() => {
      setPermissions([...permissionService.getPermissions()]);
    });
    return unsub;
  }, []);

  const handleToggle = (resourceKey: string, role: Role) => {
    permissionService.togglePermission(resourceKey, role);
    const currentUser = authService.getCurrentUser();
    auditService.logEvent({
      userId: currentUser.id,
      userName: currentUser.name,
      userEmail: currentUser.email,
      userRole: currentUser.role,
      action: 'POLICY_CHANGE',
      queryText: `Toggled permission: ${resourceKey} for ${role}`,
      resourceTitle: `Matrix: ${resourceKey}`,
      result: 'ALLOWED',
      securityStatus: 'SECURE',
      severity: 'HIGH',
      details: `Administrator updated RBAC vector collection retrieval privileges for role ${role}`,
      tenantId: currentUser.tenantId,
    });
  };

  // Compute ABAC Simulator Result
  const clearanceRank: Record<ClearanceLevel, number> = {
    'Level 1': 1,
    'Level 2': 2,
    'Level 3': 3,
  };
  const isClearancePass = clearanceRank[simClearance] >= clearanceRank[docRequiredClearance];
  const isDeptPass = simRole === 'ADMIN' || simDept === docDept || docClass === 'PUBLIC';
  const isSimAllowed = isClearancePass && isDeptPass;

  return (
    <div className="p-6 md:p-8 space-y-8 max-w-7xl mx-auto">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
          <span>Roles & Access Governance</span>
          <span className="text-xs font-mono font-normal text-indigo-400 bg-indigo-950/60 border border-indigo-800/60 px-2 py-0.5 rounded">
            RBAC + ABAC Matrix
          </span>
        </h1>
        <p className="text-xs md:text-sm text-slate-400 mt-0.5">
          Configure authorization policies that govern vector retrieval partition predicates and prompt context ingestion.
        </p>
      </div>

      {/* INTERACTIVE PERMISSION MATRIX (Requirement #17) */}
      <div className="rounded-xl border border-slate-800 bg-slate-900/70 overflow-hidden shadow-xl space-y-4 p-5">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-slate-800 pb-3">
          <div>
            <h2 className="text-sm font-bold text-white flex items-center gap-2">
              <KeyRound size={16} className="text-indigo-400" />
              <span>Interactive Role-Based Access Control (RBAC) Matrix</span>
            </h2>
            <p className="text-xs text-slate-400">
              Click any cell to toggle retrieval authorization for that role. Changes propagate instantly to search filters.
            </p>
          </div>
          <span className="text-[11px] font-mono text-emerald-400 bg-emerald-950/30 border border-emerald-900/50 px-2 py-1 rounded self-start sm:self-auto">
            LIVE MATRIX POLICY ACTIVE
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-800 bg-slate-950/80 text-slate-400 font-mono text-[11px] uppercase tracking-wider">
                <th className="py-3 px-4 font-semibold min-w-[220px]">Resource Category</th>
                {ROLES.map(role => (
                  <th key={role} className="py-3 px-3 font-semibold text-center min-w-[90px]">
                    {role}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {permissions.map(perm => (
                <tr key={perm.resourceKey} className="hover:bg-slate-800/30 transition-colors">
                  <td className="py-3.5 px-4 font-medium text-slate-200">
                    <div>
                      <div className="font-semibold text-white">{perm.resourceName}</div>
                      <div className="text-[11px] text-slate-400 mt-0.5 leading-snug">{perm.description}</div>
                    </div>
                  </td>

                  {ROLES.map(role => {
                    const isAllowed = perm.rolesAllowed[role];
                    return (
                      <td key={role} className="py-3.5 px-3 text-center">
                        <button
                          onClick={() => handleToggle(perm.resourceKey, role)}
                          className={`w-9 h-9 mx-auto rounded-lg flex items-center justify-center transition-all ${
                            isAllowed
                              ? 'bg-emerald-950/50 text-emerald-400 border border-emerald-800/60 hover:bg-emerald-900/50'
                              : 'bg-slate-950 text-rose-500 border border-slate-800 hover:border-slate-700'
                          }`}
                          title={`Click to ${isAllowed ? 'Revoke' : 'Grant'} ${role} access to ${perm.resourceName}`}
                        >
                          {isAllowed ? <Check size={16} strokeWidth={2.5} /> : <X size={14} />}
                        </button>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* RBAC + ABAC VISUAL DECISION ENGINE (Requirement #18) */}
      <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-6 space-y-6">
        <div>
          <h2 className="text-sm font-bold text-white flex items-center gap-2">
            <Sliders size={16} className="text-indigo-400" />
            <span>Attribute-Based Access Control (ABAC) Live Decision Engine</span>
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Test how fine-grained environmental and user attributes (Clearance, Department, Geo-Location) determine retrieval access.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* User Attributes Box */}
          <div className="lg:col-span-5 p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
            <div className="text-xs font-bold text-indigo-400 uppercase font-mono tracking-wider">
              1. User Persona Attributes
            </div>
            <div className="grid grid-cols-2 gap-2.5 text-xs">
              <div>
                <label className="block text-slate-400 text-[10px] uppercase font-mono mb-1">Role</label>
                <select
                  value={simRole}
                  onChange={e => setSimRole(e.target.value as Role)}
                  className="w-full px-2.5 py-1.5 bg-slate-900 border border-slate-800 rounded text-xs text-white"
                >
                  {ROLES.map(r => (
                    <option key={r} value={r}>{r}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-slate-400 text-[10px] uppercase font-mono mb-1">Department</label>
                <select
                  value={simDept}
                  onChange={e => setSimDept(e.target.value)}
                  className="w-full px-2.5 py-1.5 bg-slate-900 border border-slate-800 rounded text-xs text-white"
                >
                  <option value="AI">AI / Machine Learning</option>
                  <option value="ENGINEERING">Platform Engineering</option>
                  <option value="HR">Human Resources</option>
                  <option value="FINANCE">Finance</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-400 text-[10px] uppercase font-mono mb-1">Location</label>
                <select
                  value={simLocation}
                  onChange={e => setSimLocation(e.target.value)}
                  className="w-full px-2.5 py-1.5 bg-slate-900 border border-slate-800 rounded text-xs text-white"
                >
                  <option value="Hyderabad">Hyderabad (Primary DC)</option>
                  <option value="San Francisco">San Francisco (HQ)</option>
                  <option value="London">London (EMEA)</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-400 text-[10px] uppercase font-mono mb-1">Clearance</label>
                <select
                  value={simClearance}
                  onChange={e => setSimClearance(e.target.value as ClearanceLevel)}
                  className="w-full px-2.5 py-1.5 bg-slate-900 border border-slate-800 rounded text-xs text-white"
                >
                  <option value="Level 1">Level 1 (Basic)</option>
                  <option value="Level 2">Level 2 (Confidential)</option>
                  <option value="Level 3">Level 3 (Top Secret)</option>
                </select>
              </div>
            </div>
          </div>

          {/* Target Document Attributes Box */}
          <div className="lg:col-span-4 p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
            <div className="text-xs font-bold text-sky-400 uppercase font-mono tracking-wider">
              2. Target Document Attributes
            </div>
            <div className="space-y-2.5 text-xs">
              <div>
                <label className="block text-slate-400 text-[10px] uppercase font-mono mb-1">Document Department</label>
                <select
                  value={docDept}
                  onChange={e => setDocDept(e.target.value)}
                  className="w-full px-2.5 py-1.5 bg-slate-900 border border-slate-800 rounded text-xs text-white"
                >
                  <option value="AI">AI / Machine Learning</option>
                  <option value="ENGINEERING">Platform Engineering</option>
                  <option value="HR">Human Resources</option>
                  <option value="FINANCE">Finance</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-slate-400 text-[10px] uppercase font-mono mb-1">Classification</label>
                  <select
                    value={docClass}
                    onChange={e => setDocClass(e.target.value)}
                    className="w-full px-2.5 py-1.5 bg-slate-900 border border-slate-800 rounded text-xs text-white"
                  >
                    <option value="PUBLIC">PUBLIC</option>
                    <option value="INTERNAL">INTERNAL</option>
                    <option value="CONFIDENTIAL">CONFIDENTIAL</option>
                    <option value="HIGHLY CONFIDENTIAL">HIGHLY CONFIDENTIAL</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-400 text-[10px] uppercase font-mono mb-1">Req. Clearance</label>
                  <select
                    value={docRequiredClearance}
                    onChange={e => setDocRequiredClearance(e.target.value as ClearanceLevel)}
                    className="w-full px-2.5 py-1.5 bg-slate-900 border border-slate-800 rounded text-xs text-white"
                  >
                    <option value="Level 1">Level 1</option>
                    <option value="Level 2">Level 2</option>
                    <option value="Level 3">Level 3</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Decision Outcome Card */}
          <div className="lg:col-span-3">
            <div
              className={`p-5 rounded-xl border text-center space-y-3 transition-all ${
                isSimAllowed
                  ? 'bg-emerald-950/30 border-emerald-800/80'
                  : 'bg-rose-950/30 border-rose-800/80'
              }`}
            >
              <div className="text-[11px] font-mono uppercase text-slate-400">
                Evaluation Result
              </div>
              <div className="flex items-center justify-center">
                {isSimAllowed ? (
                  <CheckCircle2 size={36} className="text-emerald-400 animate-pulse" />
                ) : (
                  <XCircle size={36} className="text-rose-400" />
                )}
              </div>
              <div
                className={`text-lg font-black tracking-tight font-mono ${
                  isSimAllowed ? 'text-emerald-400' : 'text-rose-400'
                }`}
              >
                {isSimAllowed ? 'ACCESS GRANTED' : 'ACCESS DENIED'}
              </div>
              <div className="text-[11px] text-slate-300 leading-snug">
                {isSimAllowed
                  ? 'Clearance requirement satisfied & department match verified.'
                  : !isClearancePass
                  ? `Clearance Insufficient: User has ${simClearance}, needs ${docRequiredClearance}.`
                  : 'Department mismatch: Access restricted to authorized teams.'}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
