import { useState } from 'react';
import { UserPlus, Mail, MoreVertical, Power, Edit2, Trash2, Receipt } from 'lucide-react';
import { Card, Button, Badge, Modal, Input, Select } from '@/components/ui';
import { formatCurrency, formatNumber, roleMeta, timeAgo } from '@/lib/format';
import { cashiers as initialCashiers, branches } from '@/lib/mockData';
import { cn } from '@/lib/cn';
import type { Cashier } from '@/types';

export function CashiersPage() {
  const [cashiers, setCashiers] = useState<Cashier[]>(initialCashiers);
  const [showAdd, setShowAdd] = useState(false);
  const [menuOpen, setMenuOpen] = useState<string | null>(null);
  const [newCashier, setNewCashier] = useState({ name: '', email: '', branchId: branches[0].id });

  function addCashier() {
    const branch = branches.find((b) => b.id === newCashier.branchId);
    setCashiers([...cashiers, {
      id: `cs_${String(cashiers.length + 1).padStart(3, '0')}`,
      name: newCashier.name || 'New Cashier',
      email: newCashier.email || 'new@rasheedstores.ye',
      branchId: newCashier.branchId,
      branchName: branch?.name.split(' - ')[1] ?? branch?.name ?? 'Unknown',
      role: 'cashier',
      status: 'active',
      lastActive: new Date().toISOString(),
      transactionsToday: 0,
      volumeToday: 0,
    }]);
    setShowAdd(false);
    setNewCashier({ name: '', email: '', branchId: branches[0].id });
  }

  function toggleStatus(id: string) {
    setCashiers((prev) => prev.map((c) => c.id === id ? { ...c, status: c.status === 'active' ? 'inactive' : 'active' } : c));
    setMenuOpen(null);
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-bold text-slate-900">Cashier Management</h3>
          <p className="text-xs text-slate-400 mt-0.5">{cashiers.length} cashiers across {branches.filter(b => b.status === 'active').length} branches</p>
        </div>
        <Button onClick={() => setShowAdd(true)}><UserPlus className="w-4 h-4" /> Add Cashier</Button>
      </div>

      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/50">
                <th className="text-left px-4 py-3 font-semibold text-slate-500 text-xs uppercase tracking-wide">Cashier</th>
                <th className="text-left px-4 py-3 font-semibold text-slate-500 text-xs uppercase tracking-wide">Branch</th>
                <th className="text-left px-4 py-3 font-semibold text-slate-500 text-xs uppercase tracking-wide">Role</th>
                <th className="text-left px-4 py-3 font-semibold text-slate-500 text-xs uppercase tracking-wide">Status</th>
                <th className="text-right px-4 py-3 font-semibold text-slate-500 text-xs uppercase tracking-wide">Txns Today</th>
                <th className="text-right px-4 py-3 font-semibold text-slate-500 text-xs uppercase tracking-wide">Volume Today</th>
                <th className="text-left px-4 py-3 font-semibold text-slate-500 text-xs uppercase tracking-wide">Last Active</th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {cashiers.map((c) => (
                <tr key={c.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className={cn('w-9 h-9 rounded-lg flex items-center justify-center text-white text-xs font-bold', c.status === 'active' ? 'bg-cyan-600' : 'bg-slate-300')}>
                        {c.name.split(' ').map((n) => n[0]).join('').slice(0, 2)}
                      </div>
                      <div>
                        <div className="font-semibold text-slate-800">{c.name}</div>
                        <div className="flex items-center gap-1 text-xs text-slate-400"><Mail className="w-3 h-3" /> {c.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-slate-600 text-xs">{c.branchName}</td>
                  <td className="px-4 py-3">
                    <span className={cn('inline-flex items-center px-2 py-0.5 rounded-md text-xs font-semibold', roleMeta[c.role].bg, roleMeta[c.role].text)}>
                      {roleMeta[c.role].label}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={cn('inline-flex items-center gap-1.5 text-xs font-semibold', c.status === 'active' ? 'text-emerald-600' : 'text-slate-400')}>
                      <span className={cn('w-1.5 h-1.5 rounded-full', c.status === 'active' ? 'bg-emerald-500' : 'bg-slate-300')} />
                      {c.status === 'active' ? 'Online' : 'Offline'}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-1 text-slate-700">
                      <Receipt className="w-3.5 h-3.5 text-slate-300" />
                      {formatNumber(c.transactionsToday)}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-right font-bold text-slate-900">{formatCurrency(c.volumeToday)}</td>
                  <td className="px-4 py-3 text-xs text-slate-400">{timeAgo(c.lastActive)}</td>
                  <td className="px-4 py-3 relative">
                    <button onClick={() => setMenuOpen(menuOpen === c.id ? null : c.id)} className="w-7 h-7 rounded-md hover:bg-slate-100 flex items-center justify-center text-slate-400">
                      <MoreVertical className="w-4 h-4" />
                    </button>
                    {menuOpen === c.id && (
                      <div className="absolute right-4 top-12 w-40 bg-white rounded-lg shadow-xl border border-slate-200 overflow-hidden z-10">
                        <button className="w-full px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50 flex items-center gap-2"><Edit2 className="w-3.5 h-3.5" /> Edit</button>
                        <button onClick={() => toggleStatus(c.id)} className="w-full px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50 flex items-center gap-2"><Power className="w-3.5 h-3.5" /> {c.status === 'active' ? 'Deactivate' : 'Activate'}</button>
                        <button className="w-full px-3 py-2 text-xs font-medium text-red-600 hover:bg-red-50 flex items-center gap-2"><Trash2 className="w-3.5 h-3.5" /> Remove</button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Modal open={showAdd} onClose={() => setShowAdd(false)} title="Add New Cashier">
        <div className="space-y-4">
          <Input label="Full Name" value={newCashier.name} onChange={(e) => setNewCashier({ ...newCashier, name: e.target.value })} placeholder="e.g. Ali Al-Hamadi" />
          <Input label="Email" type="email" value={newCashier.email} onChange={(e) => setNewCashier({ ...newCashier, email: e.target.value })} placeholder="ali@rasheedstores.ye" />
          <Select label="Assign to Branch" value={newCashier.branchId} onChange={(e) => setNewCashier({ ...newCashier, branchId: e.target.value })}>
            {branches.filter((b) => b.status === 'active').map((b) => (
              <option key={b.id} value={b.id}>{b.name}</option>
            ))}
          </Select>
          <div className="p-3 rounded-lg bg-blue-50 border border-blue-100 text-xs text-blue-700">
            New cashiers receive an invitation email with temporary credentials. They will be assigned the Cashier role by default.
          </div>
          <div className="flex items-center gap-2 pt-2">
            <Button variant="outline" className="flex-1" onClick={() => setShowAdd(false)}>Cancel</Button>
            <Button className="flex-1" onClick={addCashier}>Send Invitation</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
