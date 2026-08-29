import { useState } from 'react';
import { Store, Plus, MapPin, Phone, Users, TrendingUp, MoreVertical, Edit2, Trash2, Power } from 'lucide-react';
import { Card, Button, Badge, Modal, Input, Select } from '@/components/ui';
import { formatCurrency, formatNumber } from '@/lib/format';
import { branches as initialBranches } from '@/lib/mockData';
import { cn } from '@/lib/cn';
import type { Branch } from '@/types';

export function BranchesPage() {
  const [branches, setBranches] = useState<Branch[]>(initialBranches);
  const [showAdd, setShowAdd] = useState(false);
  const [menuOpen, setMenuOpen] = useState<string | null>(null);
  const [newBranch, setNewBranch] = useState({ name: '', city: '', address: '', phone: '' });

  function addBranch() {
    const id = `br_${String(branches.length + 1).padStart(3, '0')}`;
    setBranches([...branches, {
      id, name: newBranch.name || 'New Branch', city: newBranch.city || 'Sana\'a',
      address: newBranch.address, phone: newBranch.phone, cashierCount: 0,
      status: 'active', todayVolume: 0, todayTransactions: 0,
    }]);
    setShowAdd(false);
    setNewBranch({ name: '', city: '', address: '', phone: '' });
  }

  function toggleStatus(id: string) {
    setBranches((prev) => prev.map((b) => b.id === id ? { ...b, status: b.status === 'active' ? 'inactive' : 'active' } : b));
    setMenuOpen(null);
  }

  const totalVolume = branches.reduce((s, b) => s + b.todayVolume, 0);
  const totalTxns = branches.reduce((s, b) => s + b.todayTransactions, 0);
  const activeCount = branches.filter((b) => b.status === 'active').length;

  return (
    <div className="space-y-5">
      {/* Summary */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Total Branches', value: formatNumber(branches.length), sub: `${activeCount} active` },
          { label: 'Today\'s Volume', value: formatCurrency(totalVolume), sub: 'All branches' },
          { label: 'Today\'s Transactions', value: formatNumber(totalTxns), sub: 'All branches' },
        ].map((s) => (
          <Card key={s.label} className="p-5">
            <div className="text-2xl font-bold text-slate-900">{s.value}</div>
            <div className="text-xs text-slate-500 mt-1">{s.label}</div>
            <div className="text-xs text-slate-400">{s.sub}</div>
          </Card>
        ))}
      </div>

      <div className="flex items-center justify-between">
        <h3 className="font-bold text-slate-900">All Branches</h3>
        <Button onClick={() => setShowAdd(true)}><Plus className="w-4 h-4" /> Add Branch</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {branches.map((branch) => (
          <Card key={branch.id} className={cn('p-5 relative', branch.status === 'inactive' && 'opacity-60')}>
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-start gap-3">
                <div className={cn('w-11 h-11 rounded-xl flex items-center justify-center', branch.status === 'active' ? 'bg-cyan-50 text-cyan-600' : 'bg-slate-100 text-slate-400')}>
                  <Store className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">{branch.name}</h4>
                  <Badge className={cn('mt-1', branch.status === 'active' ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-500')}>
                    {branch.status === 'active' ? 'Active' : 'Inactive'}
                  </Badge>
                </div>
              </div>
              <div className="relative">
                <button onClick={() => setMenuOpen(menuOpen === branch.id ? null : branch.id)} className="w-8 h-8 rounded-lg hover:bg-slate-100 flex items-center justify-center text-slate-400">
                  <MoreVertical className="w-4 h-4" />
                </button>
                {menuOpen === branch.id && (
                  <div className="absolute right-0 top-9 w-40 bg-white rounded-lg shadow-xl border border-slate-200 overflow-hidden z-10">
                    <button className="w-full px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50 flex items-center gap-2"><Edit2 className="w-3.5 h-3.5" /> Edit</button>
                    <button onClick={() => toggleStatus(branch.id)} className="w-full px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50 flex items-center gap-2"><Power className="w-3.5 h-3.5" /> {branch.status === 'active' ? 'Deactivate' : 'Activate'}</button>
                    <button className="w-full px-3 py-2 text-xs font-medium text-red-600 hover:bg-red-50 flex items-center gap-2"><Trash2 className="w-3.5 h-3.5" /> Delete</button>
                  </div>
                )}
              </div>
            </div>

            <div className="space-y-2 mb-4">
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <MapPin className="w-3.5 h-3.5" /> {branch.address}
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <Phone className="w-3.5 h-3.5" /> {branch.phone}
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <Users className="w-3.5 h-3.5" /> {branch.cashierCount} cashiers
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-4 border-t border-slate-100">
              <div>
                <div className="flex items-center gap-1 text-xs text-slate-400 mb-1"><TrendingUp className="w-3 h-3" /> Volume Today</div>
                <div className="text-sm font-bold text-slate-900">{formatCurrency(branch.todayVolume)}</div>
              </div>
              <div>
                <div className="text-xs text-slate-400 mb-1">Transactions</div>
                <div className="text-sm font-bold text-slate-900">{formatNumber(branch.todayTransactions)}</div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Modal open={showAdd} onClose={() => setShowAdd(false)} title="Add New Branch">
        <div className="space-y-4">
          <Input label="Branch Name" value={newBranch.name} onChange={(e) => setNewBranch({ ...newBranch, name: e.target.value })} placeholder="e.g. Sana'a - Zubairi Branch" />
          <Select label="City" value={newBranch.city} onChange={(e) => setNewBranch({ ...newBranch, city: e.target.value })}>
            <option value="">Select city</option>
            <option>Sana'a</option><option>Aden</option><option>Taiz</option><option>Hodeidah</option><option>Mukalla</option><option>Ibb</option>
          </Select>
          <Input label="Address" value={newBranch.address} onChange={(e) => setNewBranch({ ...newBranch, address: e.target.value })} placeholder="Street, landmark, building" />
          <Input label="Phone" value={newBranch.phone} onChange={(e) => setNewBranch({ ...newBranch, phone: e.target.value })} placeholder="+967 X XXX XXX" />
          <div className="flex items-center gap-2 pt-2">
            <Button variant="outline" className="flex-1" onClick={() => setShowAdd(false)}>Cancel</Button>
            <Button className="flex-1" onClick={addBranch}>Add Branch</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
