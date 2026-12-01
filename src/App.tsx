/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { authService } from './services/authService';
import { User } from './types';
import { Navbar } from './components/common/Navbar';
import { Sidebar } from './components/common/Sidebar';
import { LoginView } from './components/auth/LoginView';
import { DashboardView } from './components/dashboard/DashboardView';
import { AIChatView } from './components/chat/AIChatView';
import { DocumentsView } from './components/documents/DocumentsView';
import { EnterpriseSearchView } from './components/search/EnterpriseSearchView';
import { UsersView } from './components/users/UsersView';
import { RolesPermissionsView } from './components/roles/RolesPermissionsView';
import { SecurityCenterView } from './components/security/SecurityCenterView';
import { SecurityTestingView } from './components/security/SecurityTestingView';
import { AuditLogsView } from './components/audit/AuditLogsView';
import { RAGEvaluationView } from './components/evaluation/RAGEvaluationView';
import { AnalyticsView } from './components/analytics/AnalyticsView';
import { ArchitectureView } from './components/architecture/ArchitectureView';
import { SettingsView } from './components/settings/SettingsView';
import { Menu, X } from 'lucide-react';

export default function App() {
  const [currentUser, setCurrentUser] = useState<User>(authService.getCurrentUser());
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(authService.isLoggedIn());
  const [activePage, setActivePage] = useState<string>('dashboard');
  const [selectedDocId, setSelectedDocId] = useState<string | null>(null);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState<boolean>(false);

  useEffect(() => {
    const unsub = authService.subscribe(() => {
      setCurrentUser({ ...authService.getCurrentUser() });
      setIsLoggedIn(authService.isLoggedIn());
    });
    return unsub;
  }, []);

  const handleNavigateToDoc = (docId: string) => {
    setSelectedDocId(docId);
    setActivePage('documents');
  };

  const handleLogout = () => {
    authService.logout();
    setIsLoggedIn(false);
  };

  if (!isLoggedIn) {
    return <LoginView onLoginSuccess={() => setIsLoggedIn(true)} />;
  }

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-slate-950 text-slate-100 font-sans selection:bg-indigo-500/30 selection:text-indigo-200">
      {/* Desktop Persistent Left Sidebar */}
      <div className="hidden md:flex">
        <Sidebar
          currentUser={currentUser}
          activePage={activePage}
          onNavigate={(page) => {
            setActivePage(page);
            setSelectedDocId(null);
          }}
          onLogout={handleLogout}
        />
      </div>

      {/* Mobile Sidebar Overlay */}
      {isMobileSidebarOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          <div
            className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm"
            onClick={() => setIsMobileSidebarOpen(false)}
          />
          <div className="relative z-10 w-64 bg-slate-950 h-full border-r border-slate-800 flex flex-col">
            <div className="h-14 px-4 flex items-center justify-between border-b border-slate-800">
              <span className="font-bold text-sm text-white">Menu</span>
              <button
                onClick={() => setIsMobileSidebarOpen(false)}
                className="p-1.5 text-slate-400 hover:text-white"
              >
                <X size={18} />
              </button>
            </div>
            <Sidebar
              currentUser={currentUser}
              activePage={activePage}
              onNavigate={(page) => {
                setActivePage(page);
                setSelectedDocId(null);
                setIsMobileSidebarOpen(false);
              }}
              onLogout={handleLogout}
            />
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        {/* Top Navbar */}
        <div className="relative flex items-center">
          <button
            onClick={() => setIsMobileSidebarOpen(true)}
            className="md:hidden p-3 text-slate-400 hover:text-white border-b border-slate-800 bg-slate-950/80"
            title="Open menu"
          >
            <Menu size={18} />
          </button>
          <div className="flex-1">
            <Navbar
              currentUser={currentUser}
              activePage={activePage}
              onNavigate={(page) => {
                setActivePage(page);
                setSelectedDocId(null);
              }}
            />
          </div>
        </div>

        {/* View Routing Viewport */}
        <main className="flex-1 overflow-y-auto">
          {activePage === 'dashboard' && (
            <DashboardView
              currentUser={currentUser}
              onNavigate={(page) => setActivePage(page)}
            />
          )}

          {activePage === 'chat' && (
            <AIChatView
              currentUser={currentUser}
              onNavigateToDocument={handleNavigateToDoc}
            />
          )}

          {activePage === 'documents' && (
            <DocumentsView
              currentUser={currentUser}
              selectedDocId={selectedDocId}
              onClearSelectedDoc={() => setSelectedDocId(null)}
            />
          )}

          {activePage === 'search' && (
            <EnterpriseSearchView
              currentUser={currentUser}
              onNavigateToDocument={handleNavigateToDoc}
            />
          )}

          {activePage === 'users' && (
            <UsersView currentUser={currentUser} />
          )}

          {activePage === 'roles' && (
            <RolesPermissionsView />
          )}

          {activePage === 'security' && (
            <SecurityCenterView />
          )}

          {activePage === 'security-testing' && (
            <SecurityTestingView />
          )}

          {activePage === 'audit' && (
            <AuditLogsView />
          )}

          {activePage === 'evaluation' && (
            <RAGEvaluationView />
          )}

          {activePage === 'analytics' && (
            <AnalyticsView />
          )}

          {activePage === 'architecture' && (
            <ArchitectureView />
          )}

          {activePage === 'settings' && (
            <SettingsView currentUser={currentUser} />
          )}
        </main>
      </div>
    </div>
  );
}
