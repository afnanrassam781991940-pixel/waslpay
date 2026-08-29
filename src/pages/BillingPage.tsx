import { Check, Star, Zap, Crown, CreditCard, TrendingUp, Calendar } from 'lucide-react';
import { Card, Button, Badge } from '@/components/ui';
import { formatCurrency, planMeta } from '@/lib/format';
import { subscriptionPlans, currentMerchant } from '@/lib/mockData';
import { cn } from '@/lib/cn';
import type { PlanTier } from '@/types';

export function BillingPage() {
  const planIcons: Record<PlanTier, React.ComponentType<{ className?: string }>> = {
    starter: Zap,
    growth: Star,
    enterprise: Crown,
  };

  return (
    <div className="space-y-6">
      {/* Current plan */}
      <Card className="p-6 bg-gradient-to-br from-cyan-600 to-emerald-600 text-white border-0">
        <div className="flex items-start justify-between">
          <div>
            <div className="text-xs uppercase tracking-wider text-cyan-100 mb-1">Current Plan</div>
            <div className="text-3xl font-bold">{planMeta[currentMerchant.plan].label}</div>
            <div className="text-sm text-cyan-100 mt-1">Active since March 2024 · {currentMerchant.legalName}</div>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold">$149<span className="text-lg text-cyan-100">/mo</span></div>
            <div className="text-xs text-cyan-100 mt-1">Next billing: Sep 27, 2026</div>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-white/20">
          <div>
            <div className="text-xs text-cyan-100">Branches Used</div>
            <div className="text-xl font-bold">3 / 5</div>
          </div>
          <div>
            <div className="text-xs text-cyan-100">Transactions This Month</div>
            <div className="text-xl font-bold">8,420 / 25,000</div>
          </div>
          <div>
            <div className="text-xs text-cyan-100">Cashiers</div>
            <div className="text-xl font-bold">5 active</div>
          </div>
        </div>
      </Card>

      {/* Usage bar */}
      <Card className="p-6">
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="w-5 h-5 text-cyan-600" />
          <h3 className="font-bold text-slate-900">Monthly Usage</h3>
        </div>
        <div className="space-y-4">
          <UsageBar label="Transactions" used={8420} total={25000} color="bg-cyan-500" />
          <UsageBar label="Branches" used={3} total={5} color="bg-emerald-500" />
          <UsageBar label="Webhook Events" used={12840} total={50000} color="bg-blue-500" />
          <UsageBar label="API Calls" used={45200} total={100000} color="bg-amber-500" />
        </div>
      </Card>

      {/* Plans */}
      <div>
        <h3 className="font-bold text-slate-900 mb-1">Available Plans</h3>
        <p className="text-xs text-slate-400 mb-5">Upgrade or downgrade at any time — changes take effect immediately</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {subscriptionPlans.map((plan) => {
            const Icon = planIcons[plan.tier];
            const isCurrent = plan.tier === currentMerchant.plan;
            return (
              <Card key={plan.tier} className={cn('p-6 relative flex flex-col', plan.popular && 'border-cyan-300 ring-2 ring-cyan-100')}>
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Badge className="bg-gradient-to-r from-cyan-600 to-emerald-600 text-white px-3 py-1 shadow-md">
                      <Star className="w-3 h-3" /> Most Popular
                    </Badge>
                  </div>
                )}
                <div className="flex items-center gap-2 mb-3">
                  <div className={cn('w-9 h-9 rounded-lg flex items-center justify-center',
                    plan.tier === 'starter' ? 'bg-slate-100 text-slate-600' :
                    plan.tier === 'growth' ? 'bg-cyan-50 text-cyan-600' :
                    'bg-slate-900 text-white'
                  )}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="text-lg font-bold text-slate-900">{plan.name}</div>
                </div>
                <div className="flex items-baseline gap-1 mb-4">
                  <span className="text-3xl font-bold text-slate-900">${plan.price}</span>
                  <span className="text-sm text-slate-400">{plan.period}</span>
                </div>
                <div className="space-y-2 mb-5 flex-1">
                  {plan.features.map((f) => (
                    <div key={f} className="flex items-start gap-2">
                      <Check className={cn('w-4 h-4 mt-0.5 flex-shrink-0', plan.tier === currentMerchant.plan ? 'text-cyan-600' : 'text-emerald-500')} />
                      <span className="text-xs text-slate-600">{f}</span>
                    </div>
                  ))}
                </div>
                <Button
                  variant={isCurrent ? 'outline' : plan.popular ? 'primary' : 'secondary'}
                  className="w-full"
                  disabled={isCurrent}
                >
                  {isCurrent ? 'Current Plan' : `Upgrade to ${plan.name}`}
                </Button>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Billing history */}
      <Card className="overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100 flex items-center gap-2">
          <CreditCard className="w-4 h-4 text-slate-600" />
          <h3 className="font-bold text-slate-900">Billing History</h3>
        </div>
        <div className="divide-y divide-slate-50">
          {[
            { date: 'Aug 27, 2026', amount: 149, status: 'paid', invoice: 'INV-2026-08-001' },
            { date: 'Jul 27, 2026', amount: 149, status: 'paid', invoice: 'INV-2026-07-001' },
            { date: 'Jun 27, 2026', amount: 149, status: 'paid', invoice: 'INV-2026-06-001' },
            { date: 'May 27, 2026', amount: 149, status: 'paid', invoice: 'INV-2026-05-001' },
            { date: 'Apr 27, 2026', amount: 149, status: 'paid', invoice: 'INV-2026-04-001' },
          ].map((inv) => (
            <div key={inv.invoice} className="px-5 py-3 flex items-center justify-between hover:bg-slate-50/50">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-slate-50 flex items-center justify-center">
                  <Calendar className="w-4 h-4 text-slate-400" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-slate-800">{inv.invoice}</div>
                  <div className="text-xs text-slate-400">{inv.date}</div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <Badge className="bg-emerald-50 text-emerald-600">{inv.status}</Badge>
                <span className="text-sm font-bold text-slate-900">${inv.amount}</span>
                <button className="text-xs font-medium text-cyan-600 hover:underline">Download</button>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

function UsageBar({ label, used, total, color }: { label: string; used: number; total: number; color: string }) {
  const pct = Math.min((used / total) * 100, 100);
  return (
    <div>
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-sm font-medium text-slate-700">{label}</span>
        <span className="text-xs text-slate-400">{used.toLocaleString()} / {total.toLocaleString()}</span>
      </div>
      <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
        <div className={cn('h-full rounded-full transition-all duration-500', color)} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
