import React, { useState } from 'react';
import { Shield, Lock, ShieldCheck, Database, Key, ArrowRight, UserCheck } from 'lucide-react';
import { authService, DEMO_USERS } from '../../services/authService';

interface Props {
  onLoginSuccess: () => void;
}

export const LoginView: React.FC<Props> = ({ onLoginSuccess }) => {
  const [email, setEmail] = useState('reena@company.com');
  const [password, setPassword] = useState('••••••••••••');
  const [rememberMe, setRememberMe] = useState(true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    authService.login(email);
    onLoginSuccess();
  };

  const handleQuickLogin = (demoEmail: string) => {
    authService.login(demoEmail);
    onLoginSuccess();
  };

  return (
    <div className="min-h-screen w-full bg-slate-950 flex flex-col md:flex-row items-center justify-center p-6 md:p-12 relative overflow-hidden">
      {/* Background ambient subtle glow */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-12 gap-8 items-center z-10">
        {/* Left Side: Product identity & value prop */}
        <div className="md:col-span-7 space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white shadow-lg shadow-indigo-600/30">
              <Shield size={22} />
            </div>
            <div>
              <span className="text-xl font-bold tracking-tight text-white block">
                Aegis Enterprise Intelligence
              </span>
              <span className="text-xs font-mono text-indigo-400">
                SECURITY-FIRST RAG SYSTEM
              </span>
            </div>
          </div>

          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white text-balance leading-tight">
            Securely search, understand, and interact with enterprise knowledge.
          </h1>

          <p className="text-slate-400 text-sm md:text-base leading-relaxed max-w-xl">
            A permission-aware retrieval engine ensuring the language model never reads, retrieves, or leaks information outside the verified user authorization perimeter.
          </p>

          {/* Three Feature Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
            <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 backdrop-blur-sm">
              <div className="w-7 h-7 rounded-lg bg-indigo-950 border border-indigo-800/60 flex items-center justify-center text-indigo-400 mb-2">
                <Lock size={14} />
              </div>
              <div className="text-xs font-bold text-slate-200">Permission-Aware AI</div>
              <p className="text-[11px] text-slate-400 mt-1 leading-normal">
                Hard RBAC & ABAC filters applied before embedding search.
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 backdrop-blur-sm">
              <div className="w-7 h-7 rounded-lg bg-emerald-950 border border-emerald-800/60 flex items-center justify-center text-emerald-400 mb-2">
                <Database size={14} />
              </div>
              <div className="text-xs font-bold text-slate-200">Trusted Search</div>
              <p className="text-[11px] text-slate-400 mt-1 leading-normal">
                Hybrid semantic + BM25 fusion with strict tenant boundaries.
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 backdrop-blur-sm">
              <div className="w-7 h-7 rounded-lg bg-purple-950 border border-purple-800/60 flex items-center justify-center text-purple-400 mb-2">
                <ShieldCheck size={14} />
              </div>
              <div className="text-xs font-bold text-slate-200">Auditable Answers</div>
              <p className="text-[11px] text-slate-400 mt-1 leading-normal">
                Verifiable citations with complete query audit trails.
              </p>
            </div>
          </div>
        </div>

        {/* Right Side: Login Card */}
        <div className="md:col-span-5">
          <div className="p-6 md:p-8 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-2xl backdrop-blur-md">
            <div className="mb-6">
              <h2 className="text-lg font-bold text-white">Sign In to Platform</h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Authenticate with corporate SSO or directory credentials
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  Corporate Email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  required
                  placeholder="reena@company.com"
                  className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-medium text-slate-300">
                    Password
                  </label>
                  <a href="#forgot" onClick={(e) => { e.preventDefault(); }} className="text-xs text-indigo-400 hover:text-indigo-300">
                    Forgot password?
                  </a>
                </div>
                <input
                  type="password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  required
                  className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors"
                />
              </div>

              <div className="flex items-center justify-between text-xs text-slate-400">
                <label className="flex items-center gap-2 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={e => setRememberMe(e.target.checked)}
                    className="rounded border-slate-800 bg-slate-950 text-indigo-600 focus:ring-indigo-500"
                  />
                  <span>Remember this device</span>
                </label>
                <span className="font-mono text-[11px] text-slate-400">FIDO2 Active</span>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 px-4 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-semibold flex items-center justify-center gap-2 transition-colors shadow-lg shadow-indigo-600/20"
              >
                <span>Authorize & Sign In</span>
                <ArrowRight size={14} />
              </button>

              <div className="relative my-4">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-slate-800"></div>
                </div>
                <div className="relative flex justify-center text-[10px] uppercase font-mono">
                  <span className="bg-slate-900 px-2 text-slate-400">Or continue with</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleQuickLogin('priya@company.com')}
                className="w-full py-2.5 px-4 bg-slate-950 hover:bg-slate-800 text-slate-200 border border-slate-800 rounded-lg text-xs font-medium flex items-center justify-center gap-2 transition-colors"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
                </svg>
                <span>Sign in with Google Workspace</span>
              </button>
            </form>

            {/* Quick Demo Persona switchers */}
            <div className="mt-5 pt-4 border-t border-slate-800">
              <div className="text-[11px] font-semibold text-slate-400 mb-2 flex items-center gap-1">
                <UserCheck size={12} className="text-indigo-400" />
                <span>Quick Demo Profiles (Instant Sign In):</span>
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                {DEMO_USERS.slice(0, 4).map(u => (
                  <button
                    key={u.id}
                    onClick={() => handleQuickLogin(u.email)}
                    className="p-1.5 text-left rounded bg-slate-950/80 hover:bg-slate-800/80 border border-slate-800/60 text-[11px] transition-colors"
                  >
                    <div className="font-medium text-slate-200 truncate">{u.name}</div>
                    <div className="text-[10px] text-slate-400 font-mono truncate">{u.role} · {u.department}</div>
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-4 pt-3 text-center border-t border-slate-800/50">
              <span className="text-[11px] text-slate-400 inline-flex items-center gap-1.5">
                <Key size={12} className="text-emerald-400" />
                Protected by enterprise-grade access controls
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
