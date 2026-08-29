import { useState } from 'react';
import { Wallet, Shield, Zap, ArrowRight, Lock, Mail, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { users } from '@/lib/mockData';
import { roleMeta } from '@/lib/format';
import type { UserRole } from '@/types';

export function LoginScreen() {
  const { login } = useAuth();
  const [email, setEmail] = useState('abdullah@rasheedstores.ye');
  const [password, setPassword] = useState('demo1234');
  const [showPassword, setShowPassword] = useState(false);
  const [selectedRole, setSelectedRole] = useState<UserRole>('manager');

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    login(email, selectedRole);
  }

  return (
    <div className="min-h-screen flex bg-slate-950">
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-gradient-to-br from-slate-900 via-cyan-950 to-slate-900">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 20% 30%, #0891b2 0%, transparent 50%), radial-gradient(circle at 80% 70%, #059669 0%, transparent 50%)' }} />
        <div className="relative z-10 flex flex-col justify-between p-12 text-white w-full">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-cyan-400 to-emerald-500 flex items-center justify-center shadow-lg">
              <Wallet className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="text-xl font-bold tracking-tight">QPay Yemen</div>
              <div className="text-xs text-cyan-300/70">POS Reconciliation Middleware</div>
            </div>
          </div>

          <div className="space-y-8 max-w-md">
            <div>
              <h1 className="text-4xl font-bold leading-tight mb-4">Reconcile every wallet payment in real time</h1>
              <p className="text-slate-300 leading-relaxed">
                Unify Kuraimi, Jowali, and Jeeb payment notifications with your POS cashier transactions.
                Cryptographic webhook verification, instant cashier alerts, and one-click reconciliation reports.
              </p>
            </div>
            <div className="space-y-4">
              {[
                { icon: Zap, title: 'Real-time WebSocket alerts', desc: 'Cashier notified within 2 seconds of payment confirmation' },
                { icon: Shield, title: 'HMAC-signed webhook verification', desc: 'Every callback cryptographically validated against spoofing' },
                { icon: Wallet, title: 'Unified wallet dashboard', desc: 'Kuraimi, Jowali, and Jeeb in a single reconciliation view' },
              ].map((f) => (
                <div key={f.title} className="flex items-start gap-3 group">
                  <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0 group-hover:bg-white/10 transition-colors">
                    <f.icon className="w-5 h-5 text-cyan-300" />
                  </div>
                  <div>
                    <div className="font-semibold text-sm">{f.title}</div>
                    <div className="text-xs text-slate-400">{f.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="text-xs text-slate-500">TLS 1.3 · AES-256 Key Storage · RBAC · SOC 2 Ready</div>
        </div>
      </div>

      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 lg:p-12 bg-white">
        <div className="w-full max-w-md">
          <div className="lg:hidden flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-emerald-500 flex items-center justify-center">
              <Wallet className="w-5 h-5 text-white" />
            </div>
            <div className="text-lg font-bold text-slate-900">QPay Yemen</div>
          </div>

          <h2 className="text-2xl font-bold text-slate-900 mb-1">Welcome back</h2>
          <p className="text-sm text-slate-500 mb-8">Sign in to your merchant reconciliation dashboard</p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5 uppercase tracking-wide">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all"
                  placeholder="you@store.ye"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5 uppercase tracking-wide">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-10 py-3 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all"
                  placeholder="••••••••"
                />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-2 uppercase tracking-wide">Sign in as</label>
              <div className="grid grid-cols-3 gap-2">
                {(['cashier', 'manager', 'super_admin'] as UserRole[]).map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setSelectedRole(r)}
                    className={`px-3 py-2.5 rounded-lg text-xs font-semibold border transition-all ${
                      selectedRole === r
                        ? 'border-cyan-500 bg-cyan-50 text-cyan-700'
                        : 'border-slate-200 text-slate-500 hover:border-slate-300'
                    }`}
                  >
                    {roleMeta[r].label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between text-xs">
              <label className="flex items-center gap-2 text-slate-600">
                <input type="checkbox" defaultChecked className="rounded border-slate-300 text-cyan-600 focus:ring-cyan-500" />
                Remember me
              </label>
              <a href="#" className="text-cyan-600 font-semibold hover:underline">Forgot password?</a>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-lg bg-gradient-to-r from-cyan-600 to-emerald-600 text-white font-semibold text-sm flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-cyan-500/20 transition-all group"
            >
              Sign in to Dashboard
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-slate-100">
            <div className="text-xs text-slate-400 mb-2 text-center">Quick demo access</div>
            <div className="flex flex-wrap gap-2 justify-center">
              {users.slice(0, 3).map((u) => (
                <button
                  key={u.id}
                  onClick={() => login(u.email, u.role)}
                  className="px-3 py-1.5 rounded-md text-xs font-medium bg-slate-50 border border-slate-200 text-slate-600 hover:bg-slate-100 hover:border-slate-300 transition-all"
                >
                  {u.name.split(' ')[0]} · {roleMeta[u.role].label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
