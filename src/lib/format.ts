import type { WalletType, TransactionStatus, ReconciliationStatus, UserRole, PlanTier } from '@/types';

export function formatCurrency(amount: number, currency = 'YER'): string {
  const symbols: Record<string, string> = { YER: '﷼', USD: '$', SAR: 'ر.س' };
  const symbol = symbols[currency] ?? currency;
  const formatted = new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);
  return `${symbol} ${formatted}`;
}

export function formatNumber(value: number): string {
  return new Intl.NumberFormat('en-US').format(value);
}

export function formatCompact(value: number): string {
  return new Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 1 }).format(value);
}

export function formatDateTime(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function formatTime(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
}

export function timeAgo(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const seconds = Math.floor(diff / 1000);
  if (seconds < 60) return `${seconds}s ago`;
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

export const walletMeta: Record<WalletType, { name: string; short: string; color: string; bg: string; text: string; ring: string }> = {
  kuraimi: {
    name: 'Kuraimi / Jawal Pay',
    short: 'Kuraimi',
    color: '#0891b2',
    bg: 'bg-cyan-50',
    text: 'text-cyan-700',
    ring: 'ring-cyan-200',
  },
  jowali: {
    name: 'Jowali',
    short: 'Jowali',
    color: '#059669',
    bg: 'bg-emerald-50',
    text: 'text-emerald-700',
    ring: 'ring-emerald-200',
  },
  jeeb: {
    name: 'Jeeb',
    short: 'Jeeb',
    color: '#7c3aed',
    bg: 'bg-violet-50',
    text: 'text-violet-700',
    ring: 'ring-violet-200',
  },
};

export const statusMeta: Record<TransactionStatus, { label: string; bg: string; text: string; dot: string }> = {
  pending: { label: 'Pending', bg: 'bg-amber-50', text: 'text-amber-700', dot: 'bg-amber-500' },
  paid: { label: 'Paid', bg: 'bg-emerald-50', text: 'text-emerald-700', dot: 'bg-emerald-500' },
  failed: { label: 'Failed', bg: 'bg-red-50', text: 'text-red-700', dot: 'bg-red-500' },
  expired: { label: 'Expired', bg: 'bg-gray-100', text: 'text-gray-600', dot: 'bg-gray-400' },
  reconciled: { label: 'Reconciled', bg: 'bg-blue-50', text: 'text-blue-700', dot: 'bg-blue-500' },
};

export const reconMeta: Record<ReconciliationStatus, { label: string; bg: string; text: string }> = {
  matched: { label: 'Matched', bg: 'bg-emerald-50', text: 'text-emerald-700' },
  unmatched: { label: 'Unmatched', bg: 'bg-red-50', text: 'text-red-700' },
  disputed: { label: 'Disputed', bg: 'bg-orange-50', text: 'text-orange-700' },
  pending: { label: 'Pending', bg: 'bg-amber-50', text: 'text-amber-700' },
};

export const roleMeta: Record<UserRole, { label: string; bg: string; text: string }> = {
  super_admin: { label: 'Super Admin', bg: 'bg-slate-900', text: 'text-white' },
  manager: { label: 'Manager', bg: 'bg-blue-600', text: 'text-white' },
  cashier: { label: 'Cashier', bg: 'bg-gray-200', text: 'text-gray-800' },
};

export const planMeta: Record<PlanTier, { label: string; color: string }> = {
  starter: { label: 'Starter', color: '#64748b' },
  growth: { label: 'Growth', color: '#0891b2' },
  enterprise: { label: 'Enterprise', color: '#0f172a' },
};
