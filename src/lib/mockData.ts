import type {
  User,
  Merchant,
  Branch,
  Cashier,
  Transaction,
  WebhookEvent,
  ApiKey,
  WalletConfig,
  SubscriptionPlan,
  ActivityLog,
  WalletType,
  TransactionStatus,
  ReconciliationStatus,
} from '@/types';

export const currentUser: User = {
  id: 'usr_001',
  name: 'Abdullah Al-Rashid',
  email: 'abdullah@rasheedstores.ye',
  role: 'manager',
  avatarColor: '#0891b2',
};

export const users: User[] = [
  currentUser,
  {
    id: 'usr_002',
    name: 'Salem Al-Haddad',
    email: 'salem@rasheedstores.ye',
    role: 'cashier',
    avatarColor: '#059669',
    branchId: 'br_001',
  },
  {
    id: 'usr_003',
    name: 'Fatima Al-Saleh',
    email: 'fatima@rasheedstores.ye',
    role: 'cashier',
    avatarColor: '#db2777',
    branchId: 'br_002',
  },
  {
    id: 'usr_004',
    name: 'Mohammed Al-Zubeiri',
    email: 'mohammed@rasheedstores.ye',
    role: 'super_admin',
    avatarColor: '#4f46e5',
  },
];

export const currentMerchant: Merchant = {
  id: 'mch_001',
  name: 'Al-Rashid Stores',
  legalName: 'Al-Rashid Trading & Retail Co. Ltd.',
  taxId: 'YE-TAX-2019-4421',
  plan: 'growth',
  status: 'active',
  createdAt: '2024-03-15T08:00:00Z',
};

const branchList: Branch[] = [
  {
    id: 'br_001',
    name: 'Sana\'a - Hadda Branch',
    city: 'Sana\'a',
    address: 'Hadda Street, Near Al-Saeed Tower',
    phone: '+967 1 442 881',
    cashierCount: 4,
    status: 'active',
    todayVolume: 4280000,
    todayTransactions: 187,
  },
  {
    id: 'br_002',
    name: 'Aden - Mualla Branch',
    city: 'Aden',
    address: 'Mualla Main Road, Building 14',
    phone: '+967 2 251 330',
    cashierCount: 3,
    status: 'active',
    todayVolume: 2150000,
    todayTransactions: 94,
  },
  {
    id: 'br_003',
    name: 'Taiz - Jamhouri Branch',
    city: 'Taiz',
    address: 'Al-Jamhouri Street, Opposite Central Bank',
    phone: '+967 4 331 220',
    cashierCount: 2,
    status: 'active',
    todayVolume: 980000,
    todayTransactions: 52,
  },
  {
    id: 'br_004',
    name: 'Hodeidah - Commercial Branch',
    city: 'Hodeidah',
    address: 'Commercial Street, Near Port Authority',
    phone: '+967 3 552 110',
    cashierCount: 0,
    status: 'inactive',
    todayVolume: 0,
    todayTransactions: 0,
  },
];

export { branchList as branches };

export const cashiers: Cashier[] = [
  {
    id: 'usr_002',
    name: 'Salem Al-Haddad',
    email: 'salem@rasheedstores.ye',
    branchId: 'br_001',
    branchName: 'Sana\'a - Hadda',
    role: 'cashier',
    status: 'active',
    lastActive: '2026-08-27T10:32:00Z',
    transactionsToday: 47,
    volumeToday: 1280000,
  },
  {
    id: 'usr_003',
    name: 'Fatima Al-Saleh',
    email: 'fatima@rasheedstores.ye',
    branchId: 'br_002',
    branchName: 'Aden - Mualla',
    role: 'cashier',
    status: 'active',
    lastActive: '2026-08-27T10:28:00Z',
    transactionsToday: 31,
    volumeToday: 670000,
  },
  {
    id: 'cs_003',
    name: 'Ahmed Al-Mutawakel',
    email: 'ahmed@rasheedstores.ye',
    branchId: 'br_001',
    branchName: 'Sana\'a - Hadda',
    role: 'cashier',
    status: 'active',
    lastActive: '2026-08-27T09:15:00Z',
    transactionsToday: 52,
    volumeToday: 1890000,
  },
  {
    id: 'cs_004',
    name: 'Nadia Al-Wazir',
    email: 'nadia@rasheedstores.ye',
    branchId: 'br_003',
    branchName: 'Taiz - Jamhouri',
    role: 'cashier',
    status: 'inactive',
    lastActive: '2026-08-26T18:42:00Z',
    transactionsToday: 0,
    volumeToday: 0,
  },
  {
    id: 'cs_005',
    name: 'Khaled Al-Sharabi',
    email: 'khaled@rasheedstores.ye',
    branchId: 'br_002',
    branchName: 'Aden - Mualla',
    role: 'cashier',
    status: 'active',
    lastActive: '2026-08-27T10:30:00Z',
    transactionsToday: 18,
    volumeToday: 440000,
  },
];

const wallets: WalletType[] = ['kuraimi', 'jowali', 'jeeb'];
const statuses: TransactionStatus[] = ['paid', 'paid', 'paid', 'paid', 'pending', 'failed', 'expired', 'reconciled'];
const reconStatuses: ReconciliationStatus[] = ['matched', 'matched', 'matched', 'pending', 'unmatched', 'disputed'];
const posSystems = ['Odoo POS', 'Onyx IX / Motakamel', 'Custom REST'];
const cashierNames = ['Salem Al-Haddad', 'Fatima Al-Saleh', 'Ahmed Al-Mutawakel', 'Khaled Al-Sharabi'];
const branchNames: Record<string, string> = {
  br_001: 'Sana\'a - Hadda',
  br_002: 'Aden - Mualla',
  br_003: 'Taiz - Jamhouri',
};

function randomHex(len: number): string {
  const chars = '0123456789abcdef';
  let s = '';
  for (let i = 0; i < len; i++) s += chars[Math.floor(Math.random() * chars.length)];
  return s;
}

function generateTransactions(count: number): Transaction[] {
  const txns: Transaction[] = [];
  const now = Date.now();
  for (let i = 0; i < count; i++) {
    const wallet = wallets[Math.floor(Math.random() * wallets.length)];
    const status = statuses[Math.floor(Math.random() * statuses.length)];
    const branchId = ['br_001', 'br_002', 'br_003'][Math.floor(Math.random() * 3)];
    const minutesAgo = Math.floor(Math.random() * 600);
    const createdAt = new Date(now - minutesAgo * 60_000).toISOString();
    const amount = Math.floor(Math.random() * 90000 + 5000) / 100 * 100;
    const ref = `TXN-${String(now - i).slice(-8)}`;
    const invoiceNum = `INV-2026-${String(10000 + i).padStart(5, '0')}`;
    const paid = status === 'paid' || status === 'reconciled';
    const reconStatus = status === 'reconciled' ? 'matched' : paid ? reconStatuses[Math.floor(Math.random() * reconStatuses.length)] : 'pending';

    txns.push({
      id: `txn_${String(i).padStart(4, '0')}`,
      reference: ref,
      invoiceNumber: invoiceNum,
      amount,
      currency: 'YER',
      wallet,
      status,
      reconciliationStatus: reconStatus,
      branchId,
      branchName: branchNames[branchId],
      cashierId: `cs_${String(Math.floor(Math.random() * 5) + 1).padStart(3, '0')}`,
      cashierName: cashierNames[Math.floor(Math.random() * cashierNames.length)],
      customerPhone: `+967 7${randomHex(7)}`,
      posSystem: posSystems[Math.floor(Math.random() * posSystems.length)],
      createdAt,
      paidAt: paid ? new Date(new Date(createdAt).getTime() + Math.random() * 30_000 + 2_000).toISOString() : undefined,
      webhookReceived: paid,
      webhookVerified: paid && Math.random() > 0.05,
      qrCode: `qpay:yemen:${ref}:${amount}:${wallet}`,
    });
  }
  return txns.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

export const transactions: Transaction[] = generateTransactions(80);

export const webhookEvents: WebhookEvent[] = Array.from({ length: 40 }, (_, i) => {
  const wallet = wallets[Math.floor(Math.random() * wallets.length)];
  const verified = Math.random() > 0.08;
  const statuses = ['received', 'processed', 'processed', 'processed', 'failed', 'retry'] as const;
  const status = statuses[Math.floor(Math.random() * statuses.length)];
  const minutesAgo = Math.floor(Math.random() * 120);
  const receivedAt = new Date(Date.now() - minutesAgo * 60_000).toISOString();
  return {
    id: `whk_${String(i).padStart(4, '0')}`,
    wallet,
    eventType: wallet === 'kuraimi' ? 'payment.success' : wallet === 'jowali' ? 'transaction.completed' : 'payment.captured',
    signature: `sha256=${randomHex(64)}`,
    verified,
    status,
    payloadSize: Math.floor(Math.random() * 4000 + 500),
    receivedAt,
    processedAt: status === 'processed' ? new Date(new Date(receivedAt).getTime() + Math.random() * 200 + 20).toISOString() : undefined,
    transactionRef: `TXN-${String(Date.now() - i).slice(-8)}`,
    ipAddress: `196.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`,
    latencyMs: Math.floor(Math.random() * 400 + 15),
  };
}).sort((a, b) => new Date(b.receivedAt).getTime() - new Date(a.receivedAt).getTime());

export const apiKeys: ApiKey[] = [
  {
    id: 'key_001',
    label: 'Odoo POS - Hadda',
    keyPrefix: 'rk_live_b3f2...8a91',
    scope: 'write',
    posSystem: 'Odoo POS',
    createdAt: '2024-03-20T10:00:00Z',
    lastUsed: '2026-08-27T10:31:00Z',
    status: 'active',
  },
  {
    id: 'key_002',
    label: 'Onyx IX - Aden',
    keyPrefix: 'rk_live_91ce...4d20',
    scope: 'write',
    posSystem: 'Onyx IX / Motakamel',
    createdAt: '2024-05-12T08:30:00Z',
    lastUsed: '2026-08-27T10:28:00Z',
    status: 'active',
  },
  {
    id: 'key_003',
    label: 'Reporting - Read Only',
    keyPrefix: 'rk_live_a4b8...e1f3',
    scope: 'read',
    posSystem: 'External BI',
    createdAt: '2025-01-08T14:00:00Z',
    lastUsed: '2026-08-26T22:00:00Z',
    status: 'active',
  },
  {
    id: 'key_004',
    label: 'Legacy Sync (Revoked)',
    keyPrefix: 'rk_live_77de...c2a9',
    scope: 'full',
    posSystem: 'Custom REST',
    createdAt: '2024-02-01T09:00:00Z',
    lastUsed: '2025-11-15T16:00:00Z',
    status: 'revoked',
  },
];

export const walletConfigs: WalletConfig[] = [
  {
    wallet: 'kuraimi',
    displayName: 'Kuraimi / Jawal Pay',
    webhookUrl: 'https://api.qpay.ye/webhooks/kuraimi/mch_001',
    apiKey: 'kur_live_b3f2a91c8e4d7208',
    secretKey: 'sk_live_••••••••••••••••',
    webhookSecret: 'whsec_kur_••••••••••',
    enabled: true,
    signatureScheme: 'HMAC-SHA256',
    color: '#0891b2',
  },
  {
    wallet: 'jowali',
    displayName: 'Jowali',
    webhookUrl: 'https://api.qpay.ye/webhooks/jowali/mch_001',
    apiKey: 'jow_live_91ce4d20ab8f3e17',
    secretKey: 'sk_live_••••••••••••••••',
    webhookSecret: 'whsec_jow_••••••••••',
    enabled: true,
    signatureScheme: 'HMAC-SHA256',
    color: '#059669',
  },
  {
    wallet: 'jeeb',
    displayName: 'Jeeb',
    webhookUrl: 'https://api.qpay.ye/webhooks/jeeb/mch_001',
    apiKey: 'jee_live_a4b8e1f3c2a9d750',
    secretKey: 'sk_live_••••••••••••••••',
    webhookSecret: 'whsec_jee_••••••••••',
    enabled: false,
    signatureScheme: 'HMAC-SHA512',
    color: '#7c3aed',
  },
];

export const subscriptionPlans: SubscriptionPlan[] = [
  {
    tier: 'starter',
    name: 'Starter',
    price: 49,
    currency: 'USD',
    period: '/month',
    features: ['1 Branch', 'Up to 3 Cashiers', '2 Wallet Integrations', 'Basic Analytics', 'Email Support', 'Daily Reconciliation'],
    limits: { branches: 1, transactions: '1,000/mo', cashiers: 3 },
  },
  {
    tier: 'growth',
    name: 'Growth',
    price: 149,
    currency: 'USD',
    period: '/month',
    features: ['Up to 5 Branches', 'Unlimited Cashiers', 'All 3 Wallet Integrations', 'Advanced Analytics & Charts', 'Priority Support', 'Real-time Reconciliation', 'Excel & PDF Export', 'Manual Re-check API'],
    limits: { branches: 5, transactions: '25,000/mo', cashiers: 999 },
    popular: true,
  },
  {
    tier: 'enterprise',
    name: 'Enterprise',
    price: 399,
    currency: 'USD',
    period: '/month',
    features: ['Unlimited Branches', 'Unlimited Cashiers', 'All Wallets + Custom', 'Custom Analytics Dashboard', '24/7 Phone Support', 'Instant Reconciliation', 'Dedicated Webhook Queue', 'SLA 99.9% Uptime', 'Custom POS Integration', 'Audit Log Export'],
    limits: { branches: 999, transactions: 'Unlimited', cashiers: 999 },
  },
];

export const activityLogs: ActivityLog[] = [
  { id: 'log_001', actor: 'Salem Al-Haddad', action: 'completed transaction', target: 'TXN-88234109 (﷼ 45,000)', timestamp: '2026-08-27T10:32:00Z', level: 'info' },
  { id: 'log_002', actor: 'Webhook Engine', action: 'verified payment callback', target: 'Kuraimi / TXN-88234108', timestamp: '2026-08-27T10:31:55Z', level: 'info' },
  { id: 'log_003', actor: 'System', action: 'flagged unmatched transaction', target: 'TXN-88234095 (﷼ 12,500)', timestamp: '2026-08-27T10:28:00Z', level: 'warning' },
  { id: 'log_004', actor: 'Ahmed Al-Mutawakel', action: 'triggered manual re-check', target: 'TXN-88234090', timestamp: '2026-08-27T10:15:00Z', level: 'info' },
  { id: 'log_005', actor: 'Webhook Engine', action: 'rejected invalid signature', target: 'Jowali / IP 196.201.44.12', timestamp: '2026-08-27T10:10:00Z', level: 'critical' },
  { id: 'log_006', actor: 'Abdullah Al-Rashid', action: 'added new API key', target: 'Onyx IX - Aden', timestamp: '2026-08-27T09:45:00Z', level: 'info' },
  { id: 'log_007', actor: 'System', action: 'auto-reconciled batch', target: '47 transactions matched', timestamp: '2026-08-27T09:00:00Z', level: 'info' },
  { id: 'log_008', actor: 'Fatima Al-Saleh', action: 'expired pending payment', target: 'TXN-88234080 (﷼ 8,200)', timestamp: '2026-08-27T08:50:00Z', level: 'warning' },
];

export function getDashboardMetrics(): import('@/types').DashboardMetrics {
  const paid = transactions.filter((t) => t.status === 'paid' || t.status === 'reconciled');
  const totalVolume = paid.reduce((s, t) => s + t.amount, 0);
  const total = transactions.length;
  const successRate = (paid.length / total) * 100;
  const pendingRecon = transactions.filter((t) => t.reconciliationStatus === 'pending' || t.reconciliationStatus === 'unmatched').length;
  return {
    totalVolume,
    totalTransactions: total,
    successRate: Math.round(successRate * 10) / 10,
    avgTransactionValue: Math.round(totalVolume / paid.length),
    volumeChange: 12.4,
    transactionsChange: 8.7,
    successRateChange: 2.1,
    pendingReconciliations: pendingRecon,
  };
}

export function getWalletBreakdown(): { wallet: WalletType; volume: number; count: number; percentage: number }[] {
  const paid = transactions.filter((t) => t.status === 'paid' || t.status === 'reconciled');
  const totalVolume = paid.reduce((s, t) => s + t.amount, 0) || 1;
  return wallets.map((w) => {
    const wTxns = paid.filter((t) => t.wallet === w);
    const volume = wTxns.reduce((s, t) => s + t.amount, 0);
    return { wallet: w, volume, count: wTxns.length, percentage: Math.round((volume / totalVolume) * 100) };
  });
}

export function getHourlyVolume(): { hour: string; volume: number; kuraimi: number; jowali: number; jeeb: number }[] {
  const hours: { hour: string; volume: number; kuraimi: number; jowali: number; jeeb: number }[] = [];
  for (let h = 8; h <= 22; h++) {
    const label = `${h.toString().padStart(2, '0')}:00`;
    const base = Math.floor(Math.random() * 800000 + 200000);
    const kuraimi = Math.floor(base * (0.3 + Math.random() * 0.2));
    const jowali = Math.floor(base * (0.2 + Math.random() * 0.15));
    const jeeb = Math.floor(base * (0.1 + Math.random() * 0.1));
    hours.push({ hour: label, volume: kuraimi + jowali + jeeb, kuraimi, jowali, jeeb });
  }
  return hours;
}

export function getWeeklyTrend(): { day: string; volume: number; transactions: number }[] {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  return days.map((day) => ({
    day,
    volume: Math.floor(Math.random() * 5000000 + 3000000),
    transactions: Math.floor(Math.random() * 150 + 80),
  }));
}
