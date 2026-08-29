import { useState } from 'react';
import { FileSpreadsheet, FileText, Download, Calendar, Filter, TrendingUp, BarChart3, PieChart, CheckCircle2 } from 'lucide-react';
import { Card, Button, Badge, Select } from '@/components/ui';
import { formatCurrency, formatNumber, walletMeta } from '@/lib/format';
import { transactions, branches, getWalletBreakdown, getDashboardMetrics } from '@/lib/mockData';
import { cn } from '@/lib/cn';

export function ReportsPage() {
  const [reportType, setReportType] = useState('daily');
  const [branchFilter, setBranchFilter] = useState('all');
  const [walletFilter, setWalletFilter] = useState('all');
  const [exportFormat, setExportFormat] = useState<'excel' | 'pdf'>('excel');
  const [exporting, setExporting] = useState(false);
  const [exported, setExported] = useState(false);

  const metrics = getDashboardMetrics();
  const walletData = getWalletBreakdown();

  const filteredTxns = transactions.filter((t) => {
    if (branchFilter !== 'all' && t.branchId !== branchFilter) return false;
    if (walletFilter !== 'all' && t.wallet !== walletFilter) return false;
    return t.status === 'paid' || t.status === 'reconciled';
  });

  const totalVolume = filteredTxns.reduce((s, t) => s + t.amount, 0);
  const byBranch = branches.map((b) => {
    const bTxns = filteredTxns.filter((t) => t.branchId === b.id);
    return { name: b.name, volume: bTxns.reduce((s, t) => s + t.amount, 0), count: bTxns.length };
  }).sort((a, b) => b.volume - a.volume);

  function handleExport() {
    setExporting(true);
    setExported(false);
    setTimeout(() => {
      setExporting(false);
      setExported(true);
      setTimeout(() => setExported(false), 3000);
    }, 1800);
  }

  return (
    <div className="space-y-6">
      {/* Export configuration */}
      <Card className="p-6">
        <div className="flex items-center gap-2 mb-5">
          <BarChart3 className="w-5 h-5 text-cyan-600" />
          <h3 className="font-bold text-slate-900">Generate Reconciliation Report</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-5">
          <Select label="Report Type" value={reportType} onChange={(e) => setReportType(e.target.value)}>
            <option value="daily">Daily Reconciliation</option>
            <option value="weekly">Weekly Summary</option>
            <option value="monthly">Monthly Report</option>
            <option value="custom">Custom Date Range</option>
          </Select>
          <Select label="Branch" value={branchFilter} onChange={(e) => setBranchFilter(e.target.value)}>
            <option value="all">All Branches</option>
            {branches.filter((b) => b.status === 'active').map((b) => (
              <option key={b.id} value={b.id}>{b.name}</option>
            ))}
          </Select>
          <Select label="Wallet" value={walletFilter} onChange={(e) => setWalletFilter(e.target.value)}>
            <option value="all">All Wallets</option>
            <option value="kuraimi">Kuraimi / Jawal Pay</option>
            <option value="jowali">Jowali</option>
            <option value="jeeb">Jeeb</option>
          </Select>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5 uppercase tracking-wide">Date Range</label>
            <div className="flex items-center gap-2 px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm text-slate-500">
              <Calendar className="w-4 h-4 text-slate-400" />
              <span>Aug 27, 2026 — Today</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setExportFormat('excel')}
              className={cn('flex items-center gap-2 px-4 py-2.5 rounded-lg border-2 transition-all', exportFormat === 'excel' ? 'border-emerald-500 bg-emerald-50' : 'border-slate-200 hover:border-slate-300')}
            >
              <FileSpreadsheet className={cn('w-5 h-5', exportFormat === 'excel' ? 'text-emerald-600' : 'text-slate-400')} />
              <div className="text-left">
                <div className="text-sm font-semibold text-slate-800">Excel</div>
                <div className="text-xs text-slate-400">.xlsx</div>
              </div>
            </button>
            <button
              onClick={() => setExportFormat('pdf')}
              className={cn('flex items-center gap-2 px-4 py-2.5 rounded-lg border-2 transition-all', exportFormat === 'pdf' ? 'border-red-500 bg-red-50' : 'border-slate-200 hover:border-slate-300')}
            >
              <FileText className={cn('w-5 h-5', exportFormat === 'pdf' ? 'text-red-600' : 'text-slate-400')} />
              <div className="text-left">
                <div className="text-sm font-semibold text-slate-800">PDF</div>
                <div className="text-xs text-slate-400">.pdf</div>
              </div>
            </button>
          </div>
          <div className="flex-1" />
          <Button size="lg" onClick={handleExport} disabled={exporting}>
            {exporting ? (
              <><Download className="w-4 h-4 animate-bounce" /> Generating...</>
            ) : exported ? (
              <><CheckCircle2 className="w-4 h-4 text-emerald-300" /> Downloaded!</>
            ) : (
              <><Download className="w-4 h-4" /> Export {exportFormat.toUpperCase()}</>
            )}
          </Button>
        </div>
      </Card>

      {/* Report preview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="p-6">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-4 h-4 text-cyan-600" />
            <h4 className="font-bold text-slate-900 text-sm">Summary</h4>
          </div>
          <div className="space-y-3">
            <ReportRow label="Total Volume" value={formatCurrency(totalVolume)} />
            <ReportRow label="Transactions" value={formatNumber(filteredTxns.length)} />
            <ReportRow label="Avg Value" value={formatCurrency(Math.round(totalVolume / (filteredTxns.length || 1)))} />
            <ReportRow label="Success Rate" value={`${metrics.successRate}%`} />
            <ReportRow label="Matched" value={formatNumber(filteredTxns.filter((t) => t.reconciliationStatus === 'matched').length)} />
            <ReportRow label="Unmatched" value={formatNumber(filteredTxns.filter((t) => t.reconciliationStatus === 'unmatched').length)} highlight={filteredTxns.filter((t) => t.reconciliationStatus === 'unmatched').length > 0} />
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-2 mb-4">
            <PieChart className="w-4 h-4 text-emerald-600" />
            <h4 className="font-bold text-slate-900 text-sm">By Wallet</h4>
          </div>
          <div className="space-y-3">
            {walletData.map((w) => (
              <div key={w.wallet}>
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded" style={{ background: walletMeta[w.wallet].color }} />
                    <span className="text-sm font-medium text-slate-700">{walletMeta[w.wallet].short}</span>
                  </div>
                  <span className="text-sm font-bold text-slate-900">{formatCurrency(w.volume)}</span>
                </div>
                <div className="h-1.5 rounded-full bg-slate-100 overflow-hidden">
                  <div className="h-full rounded-full" style={{ width: `${w.percentage}%`, background: walletMeta[w.wallet].color }} />
                </div>
                <div className="text-xs text-slate-400 mt-0.5">{w.count} transactions · {w.percentage}%</div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-2 mb-4">
            <Filter className="w-4 h-4 text-blue-600" />
            <h4 className="font-bold text-slate-900 text-sm">By Branch</h4>
          </div>
          <div className="space-y-3">
            {byBranch.filter((b) => b.count > 0).map((b) => (
              <div key={b.name} className="flex items-center justify-between">
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-slate-700 truncate">{b.name}</div>
                  <div className="text-xs text-slate-400">{b.count} txns</div>
                </div>
                <div className="text-sm font-bold text-slate-900">{formatCurrency(b.volume)}</div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Transaction table preview */}
      <Card className="overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
          <h3 className="font-bold text-slate-900">Report Preview</h3>
          <Badge className="bg-slate-100 text-slate-500">{filteredTxns.length} rows</Badge>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/50">
                <th className="text-left px-4 py-3 font-semibold text-slate-500 text-xs uppercase tracking-wide">Reference</th>
                <th className="text-left px-4 py-3 font-semibold text-slate-500 text-xs uppercase tracking-wide">Invoice</th>
                <th className="text-left px-4 py-3 font-semibold text-slate-500 text-xs uppercase tracking-wide">Wallet</th>
                <th className="text-right px-4 py-3 font-semibold text-slate-500 text-xs uppercase tracking-wide">Amount</th>
                <th className="text-left px-4 py-3 font-semibold text-slate-500 text-xs uppercase tracking-wide">Cashier</th>
                <th className="text-left px-4 py-3 font-semibold text-slate-500 text-xs uppercase tracking-wide">Branch</th>
                <th className="text-left px-4 py-3 font-semibold text-slate-500 text-xs uppercase tracking-wide">Reconciliation</th>
                <th className="text-left px-4 py-3 font-semibold text-slate-500 text-xs uppercase tracking-wide">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filteredTxns.slice(0, 15).map((t) => (
                <tr key={t.id} className="hover:bg-slate-50/50">
                  <td className="px-4 py-3 font-semibold text-slate-700">{t.reference}</td>
                  <td className="px-4 py-3 text-slate-500 text-xs">{t.invoiceNumber}</td>
                  <td className="px-4 py-3">
                    <span className={cn('inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs', walletMeta[t.wallet].bg, walletMeta[t.wallet].text)}>
                      {walletMeta[t.wallet].short}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right font-bold text-slate-900">{formatCurrency(t.amount)}</td>
                  <td className="px-4 py-3 text-slate-600 text-xs">{t.cashierName}</td>
                  <td className="px-4 py-3 text-slate-500 text-xs">{t.branchName}</td>
                  <td className="px-4 py-3">
                    <span className={cn('inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold',
                      t.reconciliationStatus === 'matched' ? 'bg-emerald-50 text-emerald-600' :
                      t.reconciliationStatus === 'unmatched' ? 'bg-red-50 text-red-600' :
                      t.reconciliationStatus === 'disputed' ? 'bg-orange-50 text-orange-600' :
                      'bg-amber-50 text-amber-600'
                    )}>
                      {t.reconciliationStatus}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-400">{new Date(t.createdAt).toLocaleDateString('en-GB')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

function ReportRow({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-sm text-slate-500">{label}</span>
      <span className={cn('text-sm font-bold', highlight ? 'text-red-600' : 'text-slate-900')}>{value}</span>
    </div>
  );
}
