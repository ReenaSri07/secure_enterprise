import React, { useState } from 'react';
import { User, Role, Department, ClearanceLevel, TenantId } from '../../types';
import { DEMO_USERS, authService } from '../../services/authService';
import { auditService } from '../../services/auditService';
import {
  Users,
  UserPlus,
  Shield,
  Edit2,
  Check,
  X,
  Search,
  Lock,
  UserCheck,
} from 'lucide-react';

interface Props {
  currentUser: User;
}

export const UsersView: React.FC<Props> = ({ currentUser }) => {
  const [usersList, setUsersList] = useState<User[]>([...DEMO_USERS]);
  const [searchQuery, setSearchQuery] = useState('');
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);

  // New user form state
  const [newUserName, setNewUserName] = useState('');
  const [newUserEmail, setNewUserEmail] = useState('');
  const [newUserRole, setNewUserRole] = useState<Role>('EMPLOYEE');
  const [newUserDept, setNewUserDept] = useState<Department>('ENGINEERING');
  const [newUserClearance, setNewUserClearance] = useState<ClearanceLevel>('Level 1');

  const filteredUsers = usersList.filter(u =>
    u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    u.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    u.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
    u.department.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSaveEdit = (user: User) => {
    setUsersList(prev => prev.map(u => (u.id === user.id ? user : u)));
    setEditingUser(null);

    auditService.logEvent({
      userId: currentUser.id,
      userName: currentUser.name,
      userEmail: currentUser.email,
      userRole: currentUser.role,
      action: 'PERMISSION_UPDATE',
      queryText: `Updated user profile for ${user.email}`,
      resourceTitle: `User: ${user.name}`,
      result: 'ALLOWED',
      securityStatus: 'SECURE',
      severity: 'MEDIUM',
      details: `Set role to ${user.role}, clearance to ${user.clearanceLevel}, status to ${user.status}`,
      tenantId: user.tenantId,
    });
  };

  const handleAddUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUserName.trim() || !newUserEmail.trim()) return;

    const created: User = {
      id: `user-${Date.now()}`,
      name: newUserName,
      email: newUserEmail,
      role: newUserRole,
      department: newUserDept,
      clearanceLevel: newUserClearance,
      tenantId: currentUser.tenantId,
      tenantName: currentUser.tenantName,
      status: 'ACTIVE',
      lastActive: 'Just now',
    };

    setUsersList(prev => [...prev, created]);
    setShowAddModal(false);
    setNewUserName('');
    setNewUserEmail('');

    auditService.logEvent({
      userId: currentUser.id,
      userName: currentUser.name,
      userEmail: currentUser.email,
      userRole: currentUser.role,
      action: 'PERMISSION_UPDATE',
      queryText: `Created employee account ${created.email}`,
      resourceTitle: `Directory Enrollment: ${created.name}`,
      result: 'ALLOWED',
      securityStatus: 'SECURE',
      severity: 'LOW',
      details: `Provisioned with role ${created.role} and ${created.clearanceLevel} clearance`,
      tenantId: created.tenantId,
    });
  };

  return (
    <div className="p-6 md:p-8 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
            <span>Enterprise User Directory</span>
            <span className="text-xs font-mono font-normal text-slate-400">
              ({usersList.length} identities)
            </span>
          </h1>
          <p className="text-xs md:text-sm text-slate-400 mt-0.5">
            Admin access management: assign roles, departments, and ABAC security clearance levels.
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 px-3.5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-semibold shadow-md shadow-indigo-600/20 transition-colors self-start sm:self-auto"
        >
          <UserPlus size={15} />
          <span>Add User</span>
        </button>
      </div>

      {/* Search Bar */}
      <div className="relative max-w-md">
        <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
          placeholder="Filter by name, email, role, or department..."
          className="w-full pl-9 pr-4 py-2 bg-slate-900 border border-slate-800 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
        />
      </div>

      {/* Users Table */}
      <div className="rounded-xl border border-slate-800 bg-slate-900/70 overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-800 bg-slate-950/60 text-slate-400 font-mono text-[11px] uppercase tracking-wider">
                <th className="py-3 px-4 font-semibold">User</th>
                <th className="py-3 px-3 font-semibold">Email</th>
                <th className="py-3 px-3 font-semibold">Role</th>
                <th className="py-3 px-3 font-semibold">Department</th>
                <th className="py-3 px-3 font-semibold">Clearance</th>
                <th className="py-3 px-3 font-semibold">Status</th>
                <th className="py-3 px-3 font-semibold">Last Active</th>
                <th className="py-3 px-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {filteredUsers.map(user => (
                <tr key={user.id} className="hover:bg-slate-800/40 transition-colors">
                  {/* Name with Avatar */}
                  <td className="py-3.5 px-4 font-medium text-slate-200">
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded-full bg-indigo-950 border border-indigo-800/80 flex items-center justify-center text-xs font-bold text-indigo-300 shrink-0">
                        {user.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <span className="font-semibold text-white">{user.name}</span>
                    </div>
                  </td>

                  {/* Email */}
                  <td className="py-3.5 px-3 font-mono text-slate-300">
                    {user.email}
                  </td>

                  {/* Role */}
                  <td className="py-3.5 px-3">
                    <span className="font-mono text-xs font-bold text-indigo-400">
                      {user.role}
                    </span>
                  </td>

                  {/* Department */}
                  <td className="py-3.5 px-3 text-slate-300">
                    {user.department}
                  </td>

                  {/* Clearance Level */}
                  <td className="py-3.5 px-3">
                    <span className="font-mono text-xs text-amber-300 font-semibold">
                      {user.clearanceLevel}
                    </span>
                  </td>

                  {/* Status */}
                  <td className="py-3.5 px-3">
                    <span className="inline-flex items-center gap-1.5 text-xs text-emerald-400 font-mono">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                      {user.status}
                    </span>
                  </td>

                  {/* Last Active */}
                  <td className="py-3.5 px-3 font-mono text-slate-400 text-[11px]">
                    {user.lastActive}
                  </td>

                  {/* Actions */}
                  <td className="py-3.5 px-4 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        onClick={() => authService.setCurrentUser(user)}
                        className="px-2 py-1 rounded bg-indigo-950/40 hover:bg-indigo-900/60 border border-indigo-800/50 text-indigo-300 text-[11px] font-medium transition-colors"
                        title="Simulate session as this user"
                      >
                        Impersonate
                      </button>
                      <button
                        onClick={() => setEditingUser(user)}
                        className="p-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
                        title="Edit permissions"
                      >
                        <Edit2 size={13} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Edit User Modal */}
      {editingUser && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full shadow-2xl p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-sm font-bold text-white">Edit User Credentials: {editingUser.name}</h3>
              <button onClick={() => setEditingUser(null)} className="text-slate-400 hover:text-white">
                <X size={16} />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-400 mb-1">Role (RBAC)</label>
                <select
                  value={editingUser.role}
                  onChange={e => setEditingUser({ ...editingUser, role: e.target.value as Role })}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-white"
                >
                  <option value="ADMIN">ADMIN</option>
                  <option value="HR">HR</option>
                  <option value="FINANCE">FINANCE</option>
                  <option value="MANAGER">MANAGER</option>
                  <option value="ENGINEER">ENGINEER</option>
                  <option value="EMPLOYEE">EMPLOYEE</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-400 mb-1">Department</label>
                <select
                  value={editingUser.department}
                  onChange={e => setEditingUser({ ...editingUser, department: e.target.value as Department })}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-white"
                >
                  <option value="ENGINEERING">ENGINEERING</option>
                  <option value="HR">HR</option>
                  <option value="FINANCE">FINANCE</option>
                  <option value="MANAGEMENT">MANAGEMENT</option>
                  <option value="SECURITY">SECURITY</option>
                  <option value="LEGAL">LEGAL</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-400 mb-1">Clearance Level (ABAC)</label>
                <select
                  value={editingUser.clearanceLevel}
                  onChange={e => setEditingUser({ ...editingUser, clearanceLevel: e.target.value as ClearanceLevel })}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-white"
                >
                  <option value="Level 1">Level 1 (Standard)</option>
                  <option value="Level 2">Level 2 (Confidential Personnel)</option>
                  <option value="Level 3">Level 3 (Top Secret / Executive)</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-400 mb-1">Account Status</label>
                <select
                  value={editingUser.status}
                  onChange={e => setEditingUser({ ...editingUser, status: e.target.value as any })}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-white"
                >
                  <option value="ACTIVE">ACTIVE</option>
                  <option value="SUSPENDED">SUSPENDED</option>
                  <option value="INACTIVE">INACTIVE</option>
                </select>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-800">
              <button
                onClick={() => setEditingUser(null)}
                className="px-3 py-1.5 text-xs text-slate-400 hover:text-white"
              >
                Cancel
              </button>
              <button
                onClick={() => handleSaveEdit(editingUser)}
                className="px-4 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-semibold"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add User Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <form onSubmit={handleAddUser} className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full shadow-2xl p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-sm font-bold text-white">Enroll New Enterprise User</h3>
              <button type="button" onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-white">
                <X size={16} />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-400 mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  value={newUserName}
                  onChange={e => setNewUserName(e.target.value)}
                  placeholder="e.g. Vikram Patel"
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-white"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1">Corporate Email</label>
                <input
                  type="email"
                  required
                  value={newUserEmail}
                  onChange={e => setNewUserEmail(e.target.value)}
                  placeholder="vikram@company.com"
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-slate-400 mb-1">Role</label>
                  <select
                    value={newUserRole}
                    onChange={e => setNewUserRole(e.target.value as Role)}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-white"
                  >
                    <option value="EMPLOYEE">EMPLOYEE</option>
                    <option value="ENGINEER">ENGINEER</option>
                    <option value="MANAGER">MANAGER</option>
                    <option value="HR">HR</option>
                    <option value="FINANCE">FINANCE</option>
                    <option value="ADMIN">ADMIN</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-400 mb-1">Department</label>
                  <select
                    value={newUserDept}
                    onChange={e => setNewUserDept(e.target.value as Department)}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-white"
                  >
                    <option value="ENGINEERING">ENGINEERING</option>
                    <option value="HR">HR</option>
                    <option value="FINANCE">FINANCE</option>
                    <option value="MANAGEMENT">MANAGEMENT</option>
                    <option value="SECURITY">SECURITY</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-slate-400 mb-1">Clearance Level</label>
                <select
                  value={newUserClearance}
                  onChange={e => setNewUserClearance(e.target.value as ClearanceLevel)}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-white"
                >
                  <option value="Level 1">Level 1 (Standard)</option>
                  <option value="Level 2">Level 2 (Confidential Personnel)</option>
                  <option value="Level 3">Level 3 (Top Secret / Executive)</option>
                </select>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-800">
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="px-3 py-1.5 text-xs text-slate-400 hover:text-white"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-semibold shadow-md"
              >
                Provision User
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
