import { TrendingUp, DollarSign, Receipt, CheckCircle2, AlertTriangle, Zap } from 'lucide-react';
import { Card, StatCard, Badge } from '@/components/ui';
import { formatCurrency, formatNumber, walletMeta, statusMeta, timeAgo } from '@/lib/format';
import { getDashboardMetrics, getWalletBreakdown, getHourlyVolume, getWeeklyTrend, transactions, activityLogs } from '@/lib/mockData';
import { cn } from '@/lib/cn';

export function DashboardPage() {
  const metrics = getDashboardMetrics();
  const walletData = getWalletBreakdown();
  const hourly = getHourlyVolume();
  const weekly = getWeeklyTrend();
  const recentTxns = transactions.slice(0, 8);
  const maxHourVolume = Math.max(...hourly.map((h) => h.volume));
  const maxWeeklyVol = Math.max(...weekly.map((d) => d.volume));

  return (
    <div className="space-y-6">
      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total Volume Today" value={formatCurrency(metrics.totalVolume)} change={metrics.volumeChange} icon={DollarSign} accent="bg-cyan-50 text-cyan-600" sublabel="Across all wallets" />
        <StatCard label="Transactions" value={formatNumber(metrics.totalTransactions)} change={metrics.transactionsChange} icon={Receipt} accent="bg-emerald-50 text-emerald-600" sublabel="Today vs yesterday" />
        <StatCard label="Success Rate" value={`${metrics.successRate}%`} change={metrics.successRateChange} icon={CheckCircle2} accent="bg-blue-50 text-blue-600" sublabel="Paid / total" />
        <StatCard label="Pending Reconciliation" value={formatNumber(metrics.pendingReconciliations)} icon={AlertTriangle} accent="bg-amber-50 text-amber-600" sublabel="Needs attention" />
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Hourly volume chart */}
        <Card className="lg:col-span-2 p-6">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="font-bold text-slate-900">Transaction Volume by Hour</h3>
              <p className="text-xs text-slate-400 mt-0.5">Wallet breakdown across business hours</p>
            </div>
            <div className="flex items-center gap-3 text-xs">
              {(['kuraimi', 'jowali', 'jeeb'] as const).map((w) => (
                <div key={w} className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-sm" style={{ background: walletMeta[w].color }} />
                  <span className="text-slate-500">{walletMeta[w].short}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="flex items-end gap-1.5 h-48">
            {hourly.map((h) => (
              <div key={h.hour} className="flex-1 flex flex-col items-center gap-1 group">
                <div className="w-full flex flex-col-reverse rounded-t-md overflow-hidden hover:opacity-80 transition-opacity" style={{ height: `${(h.volume / maxHourVolume) * 100}%` }}>
                  <div style={{ height: `${(h.kuraimi / h.volume) * 100}%`, background: walletMeta.kuraimi.color }} />
                  <div style={{ height: `${(h.jowali / h.volume) * 100}%`, background: walletMeta.jowali.color }} />
                  <div style={{ height: `${(h.jeeb / h.volume) * 100}%`, background: walletMeta.jeeb.color }} />
                </div>
                <span className="text-[9px] text-slate-400 font-medium">{h.hour.split(':')[0]}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Wallet distribution */}
        <Card className="p-6">
          <h3 className="font-bold text-slate-900 mb-1">Wallet Distribution</h3>
          <p className="text-xs text-slate-400 mb-5">Volume share by gateway</p>
          <div className="space-y-4">
            {walletData.map((w) => (
              <div key={w.wallet}>
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded" style={{ background: walletMeta[w.wallet].color }} />
                    <span className="text-sm font-medium text-slate-700">{walletMeta[w.wallet].short}</span>
                  </div>
                  <span className="text-sm font-bold text-slate-900">{w.percentage}%</span>
                </div>
                <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                  <div className="h-full rounded-full transition-all duration-500" style={{ width: `${w.percentage}%`, background: walletMeta[w.wallet].color }} />
                </div>
                <div className="flex items-center justify-between mt-1">
                  <span className="text-xs text-slate-400">{formatCurrency(w.volume)}</span>
                  <span className="text-xs text-slate-400">{w.count} txns</span>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-5 pt-5 border-t border-slate-100">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-400">Avg transaction value</span>
              <span className="font-bold text-slate-900">{formatCurrency(metrics.avgTransactionValue)}</span>
            </div>
          </div>
        </Card>
      </div>

      {/* Weekly trend + Recent transactions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="p-6">
          <div className="flex items-center gap-2 mb-1">
            <TrendingUp className="w-4 h-4 text-cyan-600" />
            <h3 className="font-bold text-slate-900">Weekly Trend</h3>
          </div>
          <p className="text-xs text-slate-400 mb-5">Last 7 days volume</p>
          <div className="flex items-end gap-2 h-32">
            {weekly.map((d) => (
              <div key={d.day} className="flex-1 flex flex-col items-center gap-1.5 group">
                <div className="text-[10px] font-bold text-slate-700 opacity-0 group-hover:opacity-100 transition-opacity">{formatCurrency(d.volume)}</div>
                <div className="w-full rounded-t-md bg-gradient-to-t from-cyan-600 to-cyan-400 hover:from-emerald-600 hover:to-emerald-400 transition-all" style={{ height: `${(d.volume / maxWeeklyVol) * 100}%` }} />
                <span className="text-[10px] text-slate-400 font-medium">{d.day}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card className="lg:col-span-2 overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
            <h3 className="font-bold text-slate-900">Recent Transactions</h3>
            <Badge className="bg-cyan-50 text-cyan-700">Live</Badge>
          </div>
          <div className="divide-y divide-slate-50">
            {recentTxns.map((t) => (
              <div key={t.id} className="px-6 py-3 flex items-center gap-3 hover:bg-slate-50 transition-colors">
                <div className={cn('w-9 h-9 rounded-lg flex items-center justify-center', walletMeta[t.wallet].bg)}>
                  <Zap className={cn('w-4 h-4', walletMeta[t.wallet].text)} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-semibold text-slate-800 truncate">{t.reference}</div>
                  <div className="text-xs text-slate-400">{t.cashierName} · {t.branchName}</div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-bold text-slate-900">{formatCurrency(t.amount)}</div>
                  <div className="text-[10px] text-slate-400">{timeAgo(t.createdAt)}</div>
                </div>
                <span className={cn('inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold', statusMeta[t.status].bg, statusMeta[t.status].text)}>
                  <span className={cn('w-1.5 h-1.5 rounded-full', statusMeta[t.status].dot)} />
                  {statusMeta[t.status].label}
                </span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Activity feed */}
      <Card className="p-6">
        <h3 className="font-bold text-slate-900 mb-4">System Activity</h3>
        <div className="space-y-3">
          {activityLogs.slice(0, 5).map((log) => (
            <div key={log.id} className="flex items-start gap-3">
              <div className={cn('w-2 h-2 rounded-full mt-2 flex-shrink-0', log.level === 'critical' ? 'bg-red-500' : log.level === 'warning' ? 'bg-amber-500' : 'bg-cyan-500')} />
              <div className="flex-1">
                <div className="text-sm text-slate-700">
                  <span className="font-semibold">{log.actor}</span> {log.action} <span className="text-slate-500">{log.target}</span>
                </div>
                <div className="text-xs text-slate-400">{timeAgo(log.timestamp)}</div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
