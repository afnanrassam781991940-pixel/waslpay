import { useState } from 'react';
import { KeyRound, Plus, Copy, Eye, EyeOff, Trash2, Shield, Lock, Globe, Check, AlertTriangle } from 'lucide-react';
import { Card, Button, Badge, Modal, Input, Select } from '@/components/ui';
import { formatDateTime, timeAgo } from '@/lib/format';
import { apiKeys as initialKeys } from '@/lib/mockData';
import { cn } from '@/lib/cn';
import type { ApiKey } from '@/types';

export function ApiKeysPage() {
  const [keys, setKeys] = useState<ApiKey[]>(initialKeys);
  const [showAdd, setShowAdd] = useState(false);
  const [showKey, setShowKey] = useState<string | null>(null);
  const [newKey, setNewKey] = useState({ label: '', scope: 'write' as ApiKey['scope'], posSystem: '' });
  const [generatedKey, setGeneratedKey] = useState<string | null>(null);

  function generateKey() {
    const key = `rk_live_${Math.random().toString(36).slice(2, 6)}${Math.random().toString(36).slice(2, 6)}${Math.random().toString(36).slice(2, 6)}${Math.random().toString(36).slice(2, 6)}`;
    const id = `key_${String(keys.length + 1).padStart(3, '0')}`;
    setKeys([{
      id,
      label: newKey.label || 'New API Key',
      keyPrefix: `rk_live_${key.slice(8, 12)}...${key.slice(-4)}`,
      scope: newKey.scope,
      posSystem: newKey.posSystem || 'Custom REST',
      createdAt: new Date().toISOString(),
      status: 'active',
    }, ...keys]);
    setGeneratedKey(key);
    setNewKey({ label: '', scope: 'write', posSystem: '' });
  }

  function revokeKey(id: string) {
    setKeys((prev) => prev.map((k) => k.id === id ? { ...k, status: 'revoked' } : k));
  }

  function closeAdd() {
    setShowAdd(false);
    setGeneratedKey(null);
  }

  const scopeMeta = {
    read: { label: 'Read Only', bg: 'bg-blue-50 text-blue-600' },
    write: { label: 'Read / Write', bg: 'bg-emerald-50 text-emerald-600' },
    full: { label: 'Full Access', bg: 'bg-orange-50 text-orange-600' },
  };

  return (
    <div className="space-y-6">
      {/* Security overview */}
      <Card className="p-6 bg-gradient-to-br from-slate-900 to-slate-800 text-white border-0">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-emerald-500 flex items-center justify-center flex-shrink-0">
            <Shield className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="font-bold text-lg mb-1">Security & Encryption</h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              All API keys and wallet secrets are encrypted at rest using AES-256-GCM. Communication is secured with TLS 1.3.
              Role-based access control (RBAC) governs every endpoint — cashiers, managers, and super-admins each have scoped permissions.
            </p>
            <div className="flex flex-wrap gap-2 mt-3">
              {['AES-256-GCM Storage', 'TLS 1.3 Transport', 'RBAC', 'Key Rotation', 'Audit Trail'].map((tag) => (
                <span key={tag} className="px-2.5 py-1 rounded-md bg-white/10 text-xs font-medium">{tag}</span>
              ))}
            </div>
          </div>
        </div>
      </Card>

      {/* API Keys */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-bold text-slate-900">POS Integration API Keys</h3>
          <p className="text-xs text-slate-400 mt-0.5">Keys for legacy POS systems to query transaction status and submit invoices</p>
        </div>
        <Button onClick={() => setShowAdd(true)}><Plus className="w-4 h-4" /> Generate Key</Button>
      </div>

      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/50">
                <th className="text-left px-4 py-3 font-semibold text-slate-500 text-xs uppercase tracking-wide">Label</th>
                <th className="text-left px-4 py-3 font-semibold text-slate-500 text-xs uppercase tracking-wide">API Key</th>
                <th className="text-left px-4 py-3 font-semibold text-slate-500 text-xs uppercase tracking-wide">POS System</th>
                <th className="text-left px-4 py-3 font-semibold text-slate-500 text-xs uppercase tracking-wide">Scope</th>
                <th className="text-left px-4 py-3 font-semibold text-slate-500 text-xs uppercase tracking-wide">Status</th>
                <th className="text-left px-4 py-3 font-semibold text-slate-500 text-xs uppercase tracking-wide">Last Used</th>
                <th className="text-left px-4 py-3 font-semibold text-slate-500 text-xs uppercase tracking-wide">Created</th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {keys.map((k) => (
                <tr key={k.id} className={cn('hover:bg-slate-50/50 transition-colors', k.status === 'revoked' && 'opacity-50')}>
                  <td className="px-4 py-3 font-semibold text-slate-800">{k.label}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <code className="text-xs font-mono text-slate-600">{showKey === k.id ? 'rk_live_full_key_visible_here' : k.keyPrefix}</code>
                      <button onClick={() => setShowKey(showKey === k.id ? null : k.id)} className="text-slate-400 hover:text-slate-600">
                        {showKey === k.id ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                      </button>
                      <button onClick={() => navigator.clipboard.writeText(k.keyPrefix)} className="text-slate-400 hover:text-slate-600">
                        <Copy className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-slate-600 text-xs">{k.posSystem}</td>
                  <td className="px-4 py-3">
                    <span className={cn('inline-flex items-center px-2 py-0.5 rounded-md text-xs font-semibold', scopeMeta[k.scope].bg)}>
                      {scopeMeta[k.scope].label}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={cn('inline-flex items-center gap-1.5 text-xs font-semibold', k.status === 'active' ? 'text-emerald-600' : 'text-slate-400')}>
                      <span className={cn('w-1.5 h-1.5 rounded-full', k.status === 'active' ? 'bg-emerald-500' : 'bg-slate-300')} />
                      {k.status === 'active' ? 'Active' : 'Revoked'}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-400">{k.lastUsed ? timeAgo(k.lastUsed) : 'Never'}</td>
                  <td className="px-4 py-3 text-xs text-slate-400">{formatDateTime(k.createdAt)}</td>
                  <td className="px-4 py-3">
                    {k.status === 'active' && (
                      <button onClick={() => revokeKey(k.id)} className="text-xs font-medium text-red-600 hover:text-red-700 flex items-center gap-1">
                        <Trash2 className="w-3.5 h-3.5" /> Revoke
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* REST API documentation */}
      <Card className="p-6">
        <div className="flex items-center gap-2 mb-4">
          <Globe className="w-5 h-5 text-cyan-600" />
          <h3 className="font-bold text-slate-900">POS REST API Endpoints</h3>
        </div>
        <div className="space-y-3">
          {[
            { method: 'GET', path: '/api/v1/transactions/{reference}', desc: 'Query transaction status (for legacy POS polling)' },
            { method: 'POST', path: '/api/v1/invoices', desc: 'Create a new invoice and generate dynamic QR code' },
            { method: 'POST', path: '/api/v1/transactions/{reference}/recheck', desc: 'Manual forced status sync with wallet gateway' },
            { method: 'GET', path: '/api/v1/reconciliation/report', desc: 'Download reconciliation report (Excel/PDF)' },
            { method: 'GET', path: '/api/v1/wallets/balance', desc: 'Check configured wallet balances and limits' },
          ].map((ep) => (
            <div key={ep.path} className="flex items-center gap-3 p-3 rounded-lg border border-slate-100 hover:border-slate-200 transition-colors">
              <span className={cn('px-2 py-1 rounded-md text-xs font-bold', ep.method === 'GET' ? 'bg-blue-50 text-blue-600' : 'bg-emerald-50 text-emerald-600')}>{ep.method}</span>
              <code className="text-xs font-mono text-slate-700 flex-1">{ep.path}</code>
              <span className="text-xs text-slate-400 hidden md:block">{ep.desc}</span>
            </div>
          ))}
        </div>
      </Card>

      {/* RBAC matrix */}
      <Card className="p-6">
        <div className="flex items-center gap-2 mb-4">
          <Lock className="w-5 h-5 text-slate-600" />
          <h3 className="font-bold text-slate-900">Role-Based Access Control (RBAC)</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100">
                <th className="text-left py-2.5 font-semibold text-slate-500 text-xs uppercase tracking-wide">Permission</th>
                <th className="text-center py-2.5 font-semibold text-slate-500 text-xs uppercase tracking-wide">Cashier</th>
                <th className="text-center py-2.5 font-semibold text-slate-500 text-xs uppercase tracking-wide">Manager</th>
                <th className="text-center py-2.5 font-semibold text-slate-500 text-xs uppercase tracking-wide">Super Admin</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {[
                { perm: 'View dashboard & analytics', c: true, m: true, a: true },
                { perm: 'Generate QR codes', c: true, m: true, a: true },
                { perm: 'View transactions', c: true, m: true, a: true },
                { perm: 'Manual re-check transactions', c: true, m: true, a: true },
                { perm: 'Export reports', c: false, m: true, a: true },
                { perm: 'Manage branches', c: false, m: true, a: true },
                { perm: 'Manage cashiers', c: false, m: true, a: true },
                { perm: 'Configure webhooks', c: false, m: true, a: true },
                { perm: 'Manage API keys', c: false, m: false, a: true },
                { perm: 'Manage subscription', c: false, m: false, a: true },
              ].map((row) => (
                <tr key={row.perm}>
                  <td className="py-2.5 text-slate-700">{row.perm}</td>
                  <td className="text-center py-2.5">{row.c ? <Check className="w-4 h-4 text-emerald-500 inline" /> : <span className="text-slate-300">—</span>}</td>
                  <td className="text-center py-2.5">{row.m ? <Check className="w-4 h-4 text-emerald-500 inline" /> : <span className="text-slate-300">—</span>}</td>
                  <td className="text-center py-2.5">{row.a ? <Check className="w-4 h-4 text-emerald-500 inline" /> : <span className="text-slate-300">—</span>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Generate key modal */}
      <Modal open={showAdd} onClose={closeAdd} title={generatedKey ? 'API Key Generated' : 'Generate New API Key'}>
        {generatedKey ? (
          <div className="space-y-4">
            <div className="p-4 rounded-lg bg-amber-50 border border-amber-200 flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
              <div className="text-xs text-amber-700">
                Copy your API key now. For security, it will not be shown again. Store it securely — it grants access to your POS integration endpoints.
              </div>
            </div>
            <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 flex items-center gap-2">
              <code className="text-xs font-mono text-cyan-300 flex-1 break-all">{generatedKey}</code>
              <button onClick={() => navigator.clipboard.writeText(generatedKey)} className="text-slate-400 hover:text-white flex-shrink-0">
                <Copy className="w-4 h-4" />
              </button>
            </div>
            <Button className="w-full" onClick={closeAdd}><Check className="w-4 h-4" /> Done</Button>
          </div>
        ) : (
          <div className="space-y-4">
            <Input label="Key Label" value={newKey.label} onChange={(e) => setNewKey({ ...newKey, label: e.target.value })} placeholder="e.g. Odoo POS - Hadda Branch" />
            <Select label="POS System" value={newKey.posSystem} onChange={(e) => setNewKey({ ...newKey, posSystem: e.target.value })}>
              <option value="">Select system</option>
              <option>Odoo POS</option>
              <option>Onyx IX / Motakamel</option>
              <option>Custom REST</option>
              <option>External BI</option>
            </Select>
            <Select label="Access Scope" value={newKey.scope} onChange={(e) => setNewKey({ ...newKey, scope: e.target.value as ApiKey['scope'] })}>
              <option value="read">Read Only</option>
              <option value="write">Read / Write</option>
              <option value="full">Full Access</option>
            </Select>
            <div className="flex items-center gap-2 pt-2">
              <Button variant="outline" className="flex-1" onClick={closeAdd}>Cancel</Button>
              <Button className="flex-1" onClick={generateKey}><KeyRound className="w-4 h-4" /> Generate</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
