import { useState, useMemo } from 'react';
import { Search, Filter, RefreshCw, Download, CheckCircle2, XCircle, Clock, AlertTriangle, Zap, Eye } from 'lucide-react';
import { Card, Badge, Button, Select, Input, Modal } from '@/components/ui';
import { formatCurrency, formatDateTime, walletMeta, statusMeta, reconMeta } from '@/lib/format';
import { transactions as allTxns } from '@/lib/mockData';
import { cn } from '@/lib/cn';
import type { Transaction, WalletType, TransactionStatus } from '@/types';

export function TransactionsPage() {
  const [txns, setTxns] = useState<Transaction[]>(allTxns);
  const [search, setSearch] = useState('');
  const [walletFilter, setWalletFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [reconFilter, setReconFilter] = useState<string>('all');
  const [selected, setSelected] = useState<Transaction | null>(null);
  const [rechecking, setRechecking] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return txns.filter((t) => {
      if (search && !t.reference.toLowerCase().includes(search.toLowerCase()) && !t.invoiceNumber.toLowerCase().includes(search.toLowerCase()) && !t.cashierName.toLowerCase().includes(search.toLowerCase())) return false;
      if (walletFilter !== 'all' && t.wallet !== walletFilter) return false;
      if (statusFilter !== 'all' && t.status !== statusFilter) return false;
      if (reconFilter !== 'all' && t.reconciliationStatus !== reconFilter) return false;
      return true;
    });
  }, [txns, search, walletFilter, statusFilter, reconFilter]);

  const stats = useMemo(() => {
    const paid = txns.filter((t) => t.status === 'paid' || t.status === 'reconciled');
    return {
      total: txns.length,
      paid: paid.length,
      pending: txns.filter((t) => t.status === 'pending').length,
      failed: txns.filter((t) => t.status === 'failed').length,
      unmatched: txns.filter((t) => t.reconciliationStatus === 'unmatched').length,
      volume: paid.reduce((s, t) => s + t.amount, 0),
    };
  }, [txns]);

  function handleRecheck(id: string) {
    setRechecking(id);
    setTimeout(() => {
      setTxns((prev) => prev.map((t) => {
        if (t.id === id && t.status === 'pending') {
          return { ...t, status: 'paid', paidAt: new Date().toISOString(), webhookReceived: true, webhookVerified: true, reconciliationStatus: 'matched' };
        }
        return t;
      }));
      setRechecking(null);
      setSelected((prev) => prev && prev.id === id ? { ...prev, status: 'paid', paidAt: new Date().toISOString(), webhookReceived: true, webhookVerified: true, reconciliationStatus: 'matched' } : prev);
    }, 1500);
  }

  return (
    <div className="space-y-5">
      {/* Stats bar */}
      <div className="grid grid-cols-2 lg:grid-cols-6 gap-3">
        {[
          { label: 'Total', value: stats.total, icon: Receipt, color: 'text-slate-600 bg-slate-50' },
          { label: 'Paid', value: stats.paid, icon: CheckCircle2, color: 'text-emerald-600 bg-emerald-50' },
          { label: 'Pending', value: stats.pending, icon: Clock, color: 'text-amber-600 bg-amber-50' },
          { label: 'Failed', value: stats.failed, icon: XCircle, color: 'text-red-600 bg-red-50' },
          { label: 'Unmatched', value: stats.unmatched, icon: AlertTriangle, color: 'text-orange-600 bg-orange-50' },
          { label: 'Volume', value: formatCurrency(stats.volume), icon: Zap, color: 'text-cyan-600 bg-cyan-50' },
        ].map((s) => (
          <Card key={s.label} className="p-3">
            <div className={cn('w-8 h-8 rounded-lg flex items-center justify-center mb-2', s.color)}>
              <s.icon className="w-4 h-4" />
            </div>
            <div className="text-lg font-bold text-slate-900">{typeof s.value === 'number' ? s.value : s.value}</div>
            <div className="text-xs text-slate-400">{s.label}</div>
          </Card>
        ))}
      </div>

      {/* Filters */}
      <Card className="p-4">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"
              placeholder="Search by reference, invoice, or cashier..."
            />
          </div>
          <Select value={walletFilter} onChange={(e) => setWalletFilter(e.target.value)}>
            <option value="all">All Wallets</option>
            <option value="kuraimi">Kuraimi</option>
            <option value="jowali">Jowali</option>
            <option value="jeeb">Jeeb</option>
          </Select>
          <Select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option value="all">All Statuses</option>
            <option value="paid">Paid</option>
            <option value="pending">Pending</option>
            <option value="failed">Failed</option>
            <option value="expired">Expired</option>
            <option value="reconciled">Reconciled</option>
          </Select>
          <Select value={reconFilter} onChange={(e) => setReconFilter(e.target.value)}>
            <option value="all">All Reconciliation</option>
            <option value="matched">Matched</option>
            <option value="unmatched">Unmatched</option>
            <option value="pending">Pending</option>
            <option value="disputed">Disputed</option>
          </Select>
          <Button variant="outline" size="md">
            <Filter className="w-4 h-4" /> More
          </Button>
          <Button variant="secondary" size="md">
            <Download className="w-4 h-4" /> Export
          </Button>
        </div>
      </Card>

      {/* Table */}
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/50">
                <th className="text-left px-4 py-3 font-semibold text-slate-500 text-xs uppercase tracking-wide">Reference</th>
                <th className="text-left px-4 py-3 font-semibold text-slate-500 text-xs uppercase tracking-wide">Wallet</th>
                <th className="text-right px-4 py-3 font-semibold text-slate-500 text-xs uppercase tracking-wide">Amount</th>
                <th className="text-left px-4 py-3 font-semibold text-slate-500 text-xs uppercase tracking-wide">Cashier</th>
                <th className="text-left px-4 py-3 font-semibold text-slate-500 text-xs uppercase tracking-wide">Branch</th>
                <th className="text-left px-4 py-3 font-semibold text-slate-500 text-xs uppercase tracking-wide">Status</th>
                <th className="text-left px-4 py-3 font-semibold text-slate-500 text-xs uppercase tracking-wide">Recon</th>
                <th className="text-left px-4 py-3 font-semibold text-slate-500 text-xs uppercase tracking-wide">Webhook</th>
                <th className="text-left px-4 py-3 font-semibold text-slate-500 text-xs uppercase tracking-wide">Time</th>
                <th className="text-center px-4 py-3 font-semibold text-slate-500 text-xs uppercase tracking-wide">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filtered.slice(0, 25).map((t) => (
                <tr key={t.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-4 py-3">
                    <div className="font-semibold text-slate-800">{t.reference}</div>
                    <div className="text-xs text-slate-400">{t.invoiceNumber}</div>
                  </td>
                  <td className="px-4 py-3">
                    <span className={cn('inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-xs font-medium', walletMeta[t.wallet].bg, walletMeta[t.wallet].text)}>
                      <span className="w-2 h-2 rounded-full" style={{ background: walletMeta[t.wallet].color }} />
                      {walletMeta[t.wallet].short}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right font-bold text-slate-900">{formatCurrency(t.amount)}</td>
                  <td className="px-4 py-3 text-slate-600">{t.cashierName}</td>
                  <td className="px-4 py-3 text-slate-500 text-xs">{t.branchName}</td>
                  <td className="px-4 py-3">
                    <span className={cn('inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold', statusMeta[t.status].bg, statusMeta[t.status].text)}>
                      <span className={cn('w-1.5 h-1.5 rounded-full', statusMeta[t.status].dot)} />
                      {statusMeta[t.status].label}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={cn('inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold', reconMeta[t.reconciliationStatus].bg, reconMeta[t.reconciliationStatus].text)}>
                      {reconMeta[t.reconciliationStatus].label}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    {t.webhookReceived ? (
                      <span className={cn('inline-flex items-center gap-1 text-xs font-medium', t.webhookVerified ? 'text-emerald-600' : 'text-red-600')}>
                        {t.webhookVerified ? <CheckCircle2 className="w-3.5 h-3.5" /> : <AlertTriangle className="w-3.5 h-3.5" />}
                        {t.webhookVerified ? 'Verified' : 'Unverified'}
                      </span>
                    ) : (
                      <span className="text-xs text-slate-300">—</span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-400">{formatDateTime(t.createdAt)}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-center gap-1">
                      <button onClick={() => setSelected(t)} className="w-7 h-7 rounded-md hover:bg-slate-100 flex items-center justify-center text-slate-400 hover:text-slate-700">
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                      {t.status === 'pending' && (
                        <button
                          onClick={() => handleRecheck(t.id)}
                          disabled={rechecking === t.id}
                          className="w-7 h-7 rounded-md hover:bg-cyan-50 flex items-center justify-center text-slate-400 hover:text-cyan-600 disabled:opacity-50"
                          title="Manual re-check"
                        >
                          <RefreshCw className={cn('w-3.5 h-3.5', rechecking === t.id && 'animate-spin')} />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && (
          <div className="text-center py-12 text-slate-400 text-sm">No transactions match your filters</div>
        )}
        <div className="px-4 py-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
          <span>Showing {Math.min(25, filtered.length)} of {filtered.length} transactions</span>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" disabled>Previous</Button>
            <Button variant="outline" size="sm">Next</Button>
          </div>
        </div>
      </Card>

      {/* Transaction detail modal */}
      <Modal open={!!selected} onClose={() => setSelected(null)} title="Transaction Detail" width="max-w-xl">
        {selected && (
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 rounded-lg bg-slate-50">
              <div>
                <div className="text-xs text-slate-400">Reference</div>
                <div className="text-lg font-bold text-slate-900">{selected.reference}</div>
              </div>
              <div className="text-right">
                <div className="text-xs text-slate-400">Amount</div>
                <div className="text-lg font-bold text-slate-900">{formatCurrency(selected.amount)}</div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <DetailRow label="Invoice" value={selected.invoiceNumber} />
              <DetailRow label="Wallet" value={walletMeta[selected.wallet].name} />
              <DetailRow label="Status" value={statusMeta[selected.status].label} />
              <DetailRow label="Reconciliation" value={reconMeta[selected.reconciliationStatus].label} />
              <DetailRow label="Cashier" value={selected.cashierName} />
              <DetailRow label="Branch" value={selected.branchName} />
              <DetailRow label="POS System" value={selected.posSystem} />
              <DetailRow label="Customer Phone" value={selected.customerPhone ?? '—'} />
              <DetailRow label="Created" value={formatDateTime(selected.createdAt)} />
              <DetailRow label="Paid At" value={selected.paidAt ? formatDateTime(selected.paidAt) : '—'} />
              <DetailRow label="Webhook Received" value={selected.webhookReceived ? 'Yes' : 'No'} />
              <DetailRow label="Signature Verified" value={selected.webhookVerified ? 'Yes (HMAC-SHA256)' : 'No'} />
            </div>

            <div className="p-3 rounded-lg bg-slate-900 text-xs font-mono text-slate-300 break-all">
              {selected.qrCode}
            </div>

            {selected.status === 'pending' && (
              <div className="flex items-center gap-2 p-3 rounded-lg bg-amber-50 border border-amber-200">
                <AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0" />
                <span className="text-xs text-amber-700">Payment pending. Use manual re-check to force a status sync with the wallet gateway.</span>
                <Button size="sm" onClick={() => handleRecheck(selected.id)} disabled={rechecking === selected.id}>
                  <RefreshCw className={cn('w-3.5 h-3.5', rechecking === selected.id && 'animate-spin')} /> Re-check
                </Button>
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-xs text-slate-400 mb-0.5">{label}</div>
      <div className="text-sm font-semibold text-slate-800">{value}</div>
    </div>
  );
}

function Receipt({ className }: { className?: string }) {
  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1z" /><path d="M8 7h8M8 11h8M8 15h5" /></svg>;
}
