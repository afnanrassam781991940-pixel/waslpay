import { useState } from 'react';
import {
  LayoutDashboard, Receipt, QrCode, Store, Users, Webhook,
  KeyRound, FileBarChart, CreditCard, Activity, LogOut, Menu, X,
  Bell, Search, ChevronDown, Wallet, CircleDot,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { roleMeta, timeAgo } from '@/lib/format';
import { activityLogs } from '@/lib/mockData';
import { cn } from '@/lib/cn';
import type { UserRole } from '@/types';

export type PageKey =
  | 'dashboard' | 'transactions' | 'qr' | 'branches' | 'cashiers'
  | 'webhooks' | 'apikeys' | 'reports' | 'billing' | 'activity';

interface NavItem {
  key: PageKey;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  roles: UserRole[];
  badge?: number;
}

const navItems: NavItem[] = [
  { key: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, roles: ['super_admin', 'manager', 'cashier'] },
  { key: 'transactions', label: 'Reconciliation', icon: Receipt, roles: ['super_admin', 'manager', 'cashier'], badge: 12 },
  { key: 'qr', label: 'QR Payment', icon: QrCode, roles: ['super_admin', 'manager', 'cashier'] },
  { key: 'branches', label: 'Branches', icon: Store, roles: ['super_admin', 'manager'] },
  { key: 'cashiers', label: 'Cashiers', icon: Users, roles: ['super_admin', 'manager'] },
  { key: 'webhooks', label: 'Webhooks & Verification', icon: Webhook, roles: ['super_admin', 'manager'] },
  { key: 'apikeys', label: 'API Keys & Security', icon: KeyRound, roles: ['super_admin'] },
  { key: 'reports', label: 'Reports & Export', icon: FileBarChart, roles: ['super_admin', 'manager'] },
  { key: 'billing', label: 'Subscription', icon: CreditCard, roles: ['super_admin', 'manager'] },
  { key: 'activity', label: 'Activity Log', icon: Activity, roles: ['super_admin', 'manager'] },
];

export function AppShell({
  current,
  onNavigate,
  children,
}: {
  current: PageKey;
  onNavigate: (page: PageKey) => void;
  children: React.ReactNode;
}) {
  const { user, logout, switchRole } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  if (!user) return null;
  const visibleItems = navItems.filter((item) => item.roles.includes(user.role));
  const currentItem = navItems.find((i) => i.key === current);

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <aside className={cn(
        'fixed lg:sticky top-0 left-0 z-40 h-screen w-64 bg-slate-950 text-slate-300 flex flex-col transition-transform lg:translate-x-0',
        sidebarOpen ? 'translate-x-0' : '-translate-x-full',
      )}>
        <div className="flex items-center justify-between px-5 py-5 border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-cyan-400 to-emerald-500 flex items-center justify-center shadow-lg">
              <Wallet className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="text-sm font-bold text-white tracking-tight">QPay Yemen</div>
              <div className="text-[10px] text-cyan-400/70 uppercase tracking-wider">Reconciliation</div>
            </div>
          </div>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-slate-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-0.5">
          {visibleItems.map((item) => (
            <button
              key={item.key}
              onClick={() => { onNavigate(item.key); setSidebarOpen(false); }}
              className={cn(
                'w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all group',
                current === item.key
                  ? 'bg-gradient-to-r from-cyan-600/20 to-emerald-600/10 text-white border border-cyan-700/30'
                  : 'text-slate-400 hover:bg-slate-800/50 hover:text-white',
              )}
            >
              <item.icon className={cn('w-[18px] h-[18px] flex-shrink-0', current === item.key && 'text-cyan-400')} />
              <span className="flex-1 text-left">{item.label}</span>
              {item.badge && (
                <span className="px-1.5 py-0.5 rounded-md text-[10px] font-bold bg-cyan-500/20 text-cyan-300">{item.badge}</span>
              )}
            </button>
          ))}
        </nav>

        <div className="px-3 py-4 border-t border-slate-800">
          <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-900/50 mb-2">
            <CircleDot className="w-3 h-3 text-emerald-400 animate-pulse" />
            <span className="text-xs text-slate-400">Webhook engine: </span>
            <span className="text-xs font-semibold text-emerald-400">Online</span>
          </div>
          <button onClick={logout} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-400 hover:bg-slate-800/50 hover:text-white transition-all">
            <LogOut className="w-[18px] h-[18px]" />
            Sign out
          </button>
        </div>
      </aside>

      {sidebarOpen && <div className="fixed inset-0 z-30 bg-slate-950/50 lg:hidden" onClick={() => setSidebarOpen(false)} />}

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-20 bg-white/80 backdrop-blur-lg border-b border-slate-200">
          <div className="flex items-center justify-between px-4 lg:px-8 h-16">
            <div className="flex items-center gap-3">
              <button onClick={() => setSidebarOpen(true)} className="lg:hidden w-9 h-9 rounded-lg hover:bg-slate-100 flex items-center justify-center">
                <Menu className="w-5 h-5 text-slate-600" />
              </button>
              <div>
                <h1 className="text-base font-bold text-slate-900">{currentItem?.label}</h1>
                <p className="text-xs text-slate-400 hidden sm:block">Al-Rashid Stores · Growth Plan</p>
              </div>
            </div>

            <div className="flex items-center gap-2 lg:gap-3">
              <div className="hidden md:flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-100 w-64">
                <Search className="w-4 h-4 text-slate-400" />
                <input className="bg-transparent text-sm flex-1 focus:outline-none placeholder:text-slate-400" placeholder="Search transactions..." />
              </div>

              <div className="relative">
                <button onClick={() => setNotifOpen(!notifOpen)} className="relative w-9 h-9 rounded-lg hover:bg-slate-100 flex items-center justify-center transition-colors">
                  <Bell className="w-[18px] h-[18px] text-slate-600" />
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500 ring-2 ring-white" />
                </button>
                {notifOpen && (
                  <div className="absolute right-0 top-12 w-80 bg-white rounded-xl shadow-xl border border-slate-200 overflow-hidden z-50">
                    <div className="px-4 py-3 border-b border-slate-100 font-semibold text-sm text-slate-900">Notifications</div>
                    <div className="max-h-80 overflow-y-auto">
                      {activityLogs.slice(0, 6).map((log) => (
                        <div key={log.id} className="px-4 py-3 border-b border-slate-50 hover:bg-slate-50 transition-colors">
                          <div className="flex items-start gap-2">
                            <div className={cn('w-2 h-2 rounded-full mt-1.5 flex-shrink-0', log.level === 'critical' ? 'bg-red-500' : log.level === 'warning' ? 'bg-amber-500' : 'bg-cyan-500')} />
                            <div className="flex-1 min-w-0">
                              <div className="text-xs font-semibold text-slate-800 truncate">{log.action}</div>
                              <div className="text-xs text-slate-500 truncate">{log.target}</div>
                              <div className="text-[10px] text-slate-400 mt-0.5">{timeAgo(log.timestamp)}</div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="relative">
                <button onClick={() => setUserMenuOpen(!userMenuOpen)} className="flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-slate-100 transition-colors">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-xs font-bold" style={{ background: user.avatarColor }}>
                    {user.name.split(' ').map((n) => n[0]).join('').slice(0, 2)}
                  </div>
                  <div className="hidden sm:block text-left">
                    <div className="text-xs font-semibold text-slate-800 leading-tight">{user.name}</div>
                    <div className="text-[10px] text-slate-400">{roleMeta[user.role].label}</div>
                  </div>
                  <ChevronDown className="w-4 h-4 text-slate-400 hidden sm:block" />
                </button>
                {userMenuOpen && (
                  <div className="absolute right-0 top-12 w-56 bg-white rounded-xl shadow-xl border border-slate-200 overflow-hidden z-50">
                    <div className="px-4 py-3 border-b border-slate-100">
                      <div className="text-sm font-semibold text-slate-900">{user.name}</div>
                      <div className="text-xs text-slate-400">{user.email}</div>
                    </div>
                    <div className="px-3 py-2 border-b border-slate-100">
                      <div className="text-[10px] font-semibold text-slate-400 uppercase tracking-wide mb-1.5 px-1">Switch role (demo)</div>
                      <div className="flex flex-col gap-1">
                        {(['cashier', 'manager', 'super_admin'] as UserRole[]).map((r) => (
                          <button
                            key={r}
                            onClick={() => { switchRole(r); setUserMenuOpen(false); }}
                            className={cn('px-2 py-1.5 rounded-md text-xs font-medium text-left transition-colors', user.role === r ? 'bg-cyan-50 text-cyan-700' : 'text-slate-600 hover:bg-slate-50')}
                          >
                            {roleMeta[r].label}
                          </button>
                        ))}
                      </div>
                    </div>
                    <button onClick={logout} className="w-full px-4 py-2.5 text-sm font-medium text-red-600 hover:bg-red-50 flex items-center gap-2 transition-colors">
                      <LogOut className="w-4 h-4" /> Sign out
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 lg:p-8 overflow-x-hidden">{children}</main>
      </div>
    </div>
  );
}
