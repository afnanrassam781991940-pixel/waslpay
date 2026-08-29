export type UserRole = 'super_admin' | 'manager' | 'cashier';

export type WalletType = 'kuraimi' | 'jowali' | 'jeeb';

export type TransactionStatus = 'pending' | 'paid' | 'failed' | 'expired' | 'reconciled';

export type ReconciliationStatus = 'matched' | 'unmatched' | 'disputed' | 'pending';

export type PlanTier = 'starter' | 'growth' | 'enterprise';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatarColor: string;
  branchId?: string;
}

export interface Merchant {
  id: string;
  name: string;
  legalName: string;
  taxId: string;
  plan: PlanTier;
  status: 'active' | 'suspended' | 'trial';
  createdAt: string;
}

export interface Branch {
  id: string;
  name: string;
  city: string;
  address: string;
  phone: string;
  cashierCount: number;
  status: 'active' | 'inactive';
  todayVolume: number;
  todayTransactions: number;
}

export interface Cashier {
  id: string;
  name: string;
  email: string;
  branchId: string;
  branchName: string;
  role: UserRole;
  status: 'active' | 'inactive';
  lastActive: string;
  transactionsToday: number;
  volumeToday: number;
}

export interface Transaction {
  id: string;
  reference: string;
  invoiceNumber: string;
  amount: number;
  currency: string;
  wallet: WalletType;
  status: TransactionStatus;
  reconciliationStatus: ReconciliationStatus;
  branchId: string;
  branchName: string;
  cashierId: string;
  cashierName: string;
  customerPhone?: string;
  posSystem: string;
  createdAt: string;
  paidAt?: string;
  webhookReceived: boolean;
  webhookVerified: boolean;
  qrCode: string;
}

export interface WebhookEvent {
  id: string;
  wallet: WalletType;
  eventType: string;
  signature: string;
  verified: boolean;
  status: 'received' | 'processed' | 'failed' | 'retry';
  payloadSize: number;
  receivedAt: string;
  processedAt?: string;
  transactionRef?: string;
  ipAddress: string;
  latencyMs: number;
}

export interface ApiKey {
  id: string;
  label: string;
  keyPrefix: string;
  scope: 'read' | 'write' | 'full';
  posSystem: string;
  createdAt: string;
  lastUsed?: string;
  status: 'active' | 'revoked';
}

export interface WalletConfig {
  wallet: WalletType;
  displayName: string;
  webhookUrl: string;
  apiKey: string;
  secretKey: string;
  webhookSecret: string;
  enabled: boolean;
  signatureScheme: string;
  color: string;
}

export interface SubscriptionPlan {
  tier: PlanTier;
  name: string;
  price: number;
  currency: string;
  period: string;
  features: string[];
  limits: {
    branches: number;
    transactions: string;
    cashiers: number;
  };
  popular?: boolean;
}

export interface ActivityLog {
  id: string;
  actor: string;
  action: string;
  target: string;
  timestamp: string;
  level: 'info' | 'warning' | 'critical';
}

export interface DashboardMetrics {
  totalVolume: number;
  totalTransactions: number;
  successRate: number;
  avgTransactionValue: number;
  volumeChange: number;
  transactionsChange: number;
  successRateChange: number;
  pendingReconciliations: number;
}
