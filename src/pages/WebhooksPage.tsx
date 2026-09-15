import { useState } from 'react';
import { Webhook, Shield, CheckCircle2, XCircle, RefreshCw, Eye, EyeOff, Copy, AlertTriangle, Activity, Zap, Server } from 'lucide-react';
import { Card, Button, Badge, Toggle } from '@/components/ui';
import { formatDateTime, formatTime, walletMeta } from '@/lib/format';
import { walletConfigs, webhookEvents } from '@/lib/mockData';
import { cn } from '@/lib/cn';
import type { WalletConfig } from '@/types';

export function WebhooksPage() {
  const [configs, setConfigs] = useState<WalletConfig[]>(walletConfigs);
  const [events, setEvents] = useState(webhookEvents);
  const [showSecret, setShowSecret] = useState<string | null>(null);
  const [testing, setTesting] = useState<string | null>(null);

  function toggleWallet(wallet: string) {
    setConfigs((prev) => prev.map((c) => c.wallet === wallet ? { ...c, enabled: !c.enabled } : c));
  }

  async function sendTestEvent(wallet: string) {
    setTesting(wallet);
    try {
      const response = await fetch('http://localhost:8000/webhooks/simulate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          wallet: wallet,
          reference: `REF-${Date.now()}`,
          amount: 5000,
          customer_phone: '+967770000000'
        })
      });

      const resData = await response.json();

      if (response.ok && resData.ok) {
        setEvents((prev) => [{
          id: `whk_${Date.now()}`,
          wallet: wallet as WalletConfig['wallet'],
          eventType: 'payment.success',
          signature: resData.signature,
          payload: resData.payload,
          status: 'success',
          statusCode: 200,
          receivedAt: new Date().toISOString(),
          processedAt: new Date().toISOString()
        }, ...prev]);
      }
    } catch (error) {
      console.error('Failed to simulate webhook:', error);
    } finally {
      setTesting(null);
    }
  }

  const stats = {
    received: events.length,
    verified: events.filter((e) => e.verified).length,
    failed: events.filter((e) => e.status === 'failed').length,
    avgLatency: Math.round(events.reduce((s, e) => s + e.latencyMs, 0) / events.length),
  };

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Webhooks Received', value: stats.received, icon: Webhook, color: 'bg-cyan-50 text-cyan-600' },
          { label: 'Verified (HMAC)', value: stats.verified, icon: Shield, color: 'bg-emerald-50 text-emerald-600' },
          { label: 'Failed', value: stats.failed, icon: XCircle, color: 'bg-red-50 text-red-600' },
          { label: 'Avg Latency', value: `${stats.avgLatency}ms`, icon: Zap, color: 'bg-amber-50 text-amber-600' },
        ].map((s) => (
          <Card key={s.label} className="p-5">
            <div className={cn('w-10 h-10 rounded-lg flex items-center justify-center mb-3', s.color)}>
              <s.icon className="w-5 h-5" />
            </div>
            <div className="text-2xl font-bold text-slate-900">{s.value}</div>
            <div className="text-xs text-slate-400 mt-1">{s.label}</div>
          </Card>
        ))}
      </div>

      {/* Wallet configurations */}
      <div>
        <h3 className="font-bold text-slate-900 mb-3">Wallet Webhook Configuration</h3>
        <div className="space-y-4">
          {configs.map((cfg) => (
            <Card key={cfg.wallet} className={cn('p-5', !cfg.enabled && 'opacity-70')}>
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: `${cfg.color}15`, color: cfg.color }}>
                    <Webhook className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-bold text-slate-900">{cfg.displayName}</div>
                    <div className="flex items-center gap-2 mt-0.5">
                      <Badge className={cn(cfg.enabled ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-500')}>
                        {cfg.enabled ? 'Active' : 'Disabled'}
                      </Badge>
                      <span className="text-xs text-slate-400">{cfg.signatureScheme}</span>
                    </div>
                  </div>
                </div>
                <Toggle checked={cfg.enabled} onChange={() => toggleWallet(cfg.wallet)} />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <div className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-1.5">Webhook Endpoint</div>
                  <div className="flex items-center gap-2 p-2.5 rounded-lg bg-slate-50 border border-slate-100">
                    <code className="text-xs text-slate-700 flex-1 truncate font-mono">{cfg.webhookUrl}</code>
                    <button onClick={() => navigator.clipboard.writeText(cfg.webhookUrl)} className="text-slate-400 hover:text-slate-600">
                      <Copy className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
                <div>
                  <div className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-1.5">API Key</div>
                  <div className="flex items-center gap-2 p-2.5 rounded-lg bg-slate-50 border border-slate-100">
                    <code className="text-xs text-slate-700 flex-1 truncate font-mono">{cfg.apiKey}</code>
                    <button onClick={() => navigator.clipboard.writeText(cfg.apiKey)} className="text-slate-400 hover:text-slate-600">
                      <Copy className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
                <div className="md:col-span-2">
                  <div className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-1.5">Webhook Signing Secret (HMAC)</div>
                  <div className="flex items-center gap-2 p-2.5 rounded-lg bg-slate-900 border border-slate-800">
                    <code className="text-xs text-cyan-300 flex-1 truncate font-mono">
                      {showSecret === cfg.wallet ? 'whsec_kur_a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6' : cfg.webhookSecret}
                    </code>
                    <button onClick={() => setShowSecret(showSecret === cfg.wallet ? null : cfg.wallet)} className="text-slate-400 hover:text-white">
                      {showSecret === cfg.wallet ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    </button>
                    <button onClick={() => navigator.clipboard.writeText('whsec_kur_a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6')} className="text-slate-400 hover:text-white">
                      <Copy className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 mt-4 pt-4 border-t border-slate-100">
                <Button variant="outline" size="sm" onClick={() => sendTestEvent(cfg.wallet)} disabled={testing === cfg.wallet}>
                  {testing === cfg.wallet ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Zap className="w-3.5 h-3.5" />}
                  Send Test Webhook
                </Button>
                <Button variant="ghost" size="sm"><RefreshCw className="w-3.5 h-3.5" /> Rotate Secret</Button>
                <div className="flex-1" />
                <div className="flex items-center gap-1.5 text-xs text-slate-400">
                  <Server className="w-3.5 h-3.5" /> Async queue: <span className="font-semibold text-emerald-600">Healthy</span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Verification engine info */}
      <Card className="p-5 bg-gradient-to-br from-slate-900 to-slate-800 text-white border-0">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-emerald-500 flex items-center justify-center flex-shrink-0">
            <Shield className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1">
            <h4 className="font-bold mb-1">HMAC Signature Verification Engine</h4>
            <p className="text-sm text-slate-300 leading-relaxed">
              Every incoming webhook is cryptographically validated using HMAC-SHA256/512 against your wallet-specific signing secret.
              Requests with invalid signatures are rejected before processing, preventing spoofing and replay attacks.
              Validated events enter an async message queue for high-concurrency processing during peak hours.
            </p>
            <div className="flex flex-wrap gap-2 mt-3">
              {['TLS 1.3', 'HMAC-SHA256', 'HMAC-SHA512', 'AES-256 Key Storage', 'Replay Protection', 'Async Queue'].map((tag) => (
                <span key={tag} className="px-2.5 py-1 rounded-md bg-white/10 text-xs font-medium">{tag}</span>
              ))}
            </div>
          </div>
        </div>
      </Card>

      {/* Webhook event log */}
      <Card className="overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-slate-600" />
            <h3 className="font-bold text-slate-900">Webhook Event Log</h3>
          </div>
          <Badge className="bg-emerald-50 text-emerald-600"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" /> Live</Badge>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/50">
                <th className="text-left px-4 py-3 font-semibold text-slate-500 text-xs uppercase tracking-wide">Wallet</th>
                <th className="text-left px-4 py-3 font-semibold text-slate-500 text-xs uppercase tracking-wide">Event</th>
                <th className="text-left px-4 py-3 font-semibold text-slate-500 text-xs uppercase tracking-wide">Signature</th>
                <th className="text-left px-4 py-3 font-semibold text-slate-500 text-xs uppercase tracking-wide">Verified</th>
                <th className="text-left px-4 py-3 font-semibold text-slate-500 text-xs uppercase tracking-wide">Status</th>
                <th className="text-left px-4 py-3 font-semibold text-slate-500 text-xs uppercase tracking-wide">Transaction</th>
                <th className="text-right px-4 py-3 font-semibold text-slate-500 text-xs uppercase tracking-wide">Latency</th>
                <th className="text-left px-4 py-3 font-semibold text-slate-500 text-xs uppercase tracking-wide">Received</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 max-h-96 overflow-y-auto">
              {events.slice(0, 20).map((e) => (
                <tr key={e.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-4 py-3">
                    <span className={cn('inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-xs font-medium', walletMeta[e.wallet].bg, walletMeta[e.wallet].text)}>
                      <span className="w-2 h-2 rounded-full" style={{ background: walletMeta[e.wallet].color }} />
                      {walletMeta[e.wallet].short}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-slate-600">{e.eventType}</td>
                  <td className="px-4 py-3 font-mono text-xs text-slate-400 truncate max-w-[120px]">{e.signature.slice(0, 20)}...</td>
                  <td className="px-4 py-3">
                    {e.verified ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    ) : (
                      <span className="inline-flex items-center gap-1 text-xs text-red-600"><AlertTriangle className="w-3.5 h-3.5" /> Rejected</span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <span className={cn('inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold',
                      e.status === 'processed' ? 'bg-emerald-50 text-emerald-600' :
                      e.status === 'failed' ? 'bg-red-50 text-red-600' :
                      e.status === 'retry' ? 'bg-amber-50 text-amber-600' :
                      'bg-slate-100 text-slate-500'
                    )}>
                      {e.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-slate-500">{e.transactionRef ?? '—'}</td>
                  <td className="px-4 py-3 text-right text-xs text-slate-500">{e.latencyMs}ms</td>
                  <td className="px-4 py-3 text-xs text-slate-400">{formatTime(e.receivedAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
