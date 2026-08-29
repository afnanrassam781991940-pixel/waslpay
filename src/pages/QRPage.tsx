import { useState } from 'react';
import { QRCodeCanvas } from 'qrcode.react';
import { QrCode, Copy, Check, Download, RefreshCw, Store, Wallet as WalletIcon, Clock, Zap } from 'lucide-react';
import { Card, Button, Input, Select, Badge } from '@/components/ui';
import { formatCurrency, walletMeta } from '@/lib/format';
import { branches } from '@/lib/mockData';
import { cn } from '@/lib/cn';
import type { WalletType } from '@/types';

export function QRPage() {
  const [amount, setAmount] = useState('25000');
  const [reference, setReference] = useState(`INV-2026-${Math.floor(Math.random() * 90000 + 10000)}`);
  const [wallet, setWallet] = useState<WalletType>('kuraimi');
  const [branchId, setBranchId] = useState(branches[0].id);
  const [customerPhone, setCustomerPhone] = useState('');
  const [copied, setCopied] = useState(false);
  const [generated, setGenerated] = useState(true);

  const qrPayload = `qpay:yemen:mch_001:${reference}:${amount}:${wallet}:${branchId}`;
  const branch = branches.find((b) => b.id === branchId);

  function handleGenerate() {
    setReference(`INV-2026-${Math.floor(Math.random() * 90000 + 10000)}`);
    setGenerated(true);
  }

  function handleCopy() {
    navigator.clipboard.writeText(qrPayload);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  function downloadQR() {
    const canvas = document.getElementById('qr-canvas') as HTMLCanvasElement;
    if (!canvas) return;
    const url = canvas.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = url;
    a.download = `qpay-${reference}.png`;
    a.click();
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* QR Display */}
        <Card className="p-8 flex flex-col items-center">
          <div className="w-full flex items-center justify-between mb-6">
            <div>
              <h3 className="font-bold text-slate-900">Dynamic Payment QR</h3>
              <p className="text-xs text-slate-400 mt-0.5">Customer scans to pay instantly</p>
            </div>
            <Badge className={cn(walletMeta[wallet].bg, walletMeta[wallet].text)}>
              <span className="w-2 h-2 rounded-full" style={{ background: walletMeta[wallet].color }} />
              {walletMeta[wallet].short}
            </Badge>
          </div>

          <div className="relative">
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-cyan-400/20 to-emerald-400/20 blur-xl" />
            <div className="relative p-6 bg-white rounded-2xl border-2 border-slate-100 shadow-lg">
              <QRCodeCanvas
                id="qr-canvas"
                value={qrPayload}
                size={240}
                level="M"
                includeMargin={false}
                imageSettings={{
                  src: 'data:image/svg+xml;base64,' + btoa('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%230891b2"><path d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z M12 7v5l3 3"/></svg>'),
                  height: 32,
                  width: 32,
                  excavate: true,
                }}
              />
            </div>
          </div>

          <div className="mt-6 w-full space-y-3">
            <div className="flex items-center justify-between p-3 rounded-lg bg-slate-50">
              <span className="text-xs text-slate-400">Amount Due</span>
              <span className="text-xl font-bold text-slate-900">{formatCurrency(parseFloat(amount) || 0)}</span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg bg-slate-50">
              <span className="text-xs text-slate-400">Reference</span>
              <span className="text-sm font-mono font-semibold text-slate-700">{reference}</span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg bg-slate-50">
              <span className="text-xs text-slate-400">Merchant</span>
              <span className="text-sm font-semibold text-slate-700">Al-Rashid Stores · {branch?.city}</span>
            </div>
          </div>

          <div className="mt-4 flex items-center gap-2 w-full">
            <Button variant="outline" className="flex-1" onClick={handleCopy}>
              {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
              {copied ? 'Copied!' : 'Copy payload'}
            </Button>
            <Button variant="outline" className="flex-1" onClick={downloadQR}>
              <Download className="w-4 h-4" /> Download PNG
            </Button>
          </div>
        </Card>

        {/* Configuration */}
        <div className="space-y-5">
          <Card className="p-6">
            <div className="flex items-center gap-2 mb-5">
              <QrCode className="w-5 h-5 text-cyan-600" />
              <h3 className="font-bold text-slate-900">Generate QR Code</h3>
            </div>

            <div className="space-y-4">
              <Input
                label="Invoice Amount (YER)"
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="e.g. 25000"
              />

              <Input
                label="Reference / Invoice Number"
                value={reference}
                onChange={(e) => setReference(e.target.value)}
                placeholder="INV-2026-XXXXX"
              />

              <Select label="Wallet / Payment Gateway" value={wallet} onChange={(e) => setWallet(e.target.value as WalletType)}>
                <option value="kuraimi">Kuraimi / Jawal Pay</option>
                <option value="jowali">Jowali</option>
                <option value="jeeb">Jeeb</option>
              </Select>

              <Select label="Branch" value={branchId} onChange={(e) => setBranchId(e.target.value)}>
                {branches.filter((b) => b.status === 'active').map((b) => (
                  <option key={b.id} value={b.id}>{b.name}</option>
                ))}
              </Select>

              <Input
                label="Customer Phone (optional)"
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                placeholder="+967 7XX XXX XXX"
              />

              <Button className="w-full" size="lg" onClick={handleGenerate}>
                <RefreshCw className="w-4 h-4" /> Generate New QR
              </Button>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-2 mb-3">
              <Zap className="w-4 h-4 text-amber-500" />
              <h4 className="font-semibold text-slate-900 text-sm">How it works</h4>
            </div>
            <div className="space-y-2.5">
              {[
                'Cashier enters invoice amount and selects wallet',
                'System generates a signed dynamic QR with amount + reference',
                'Customer scans QR with their wallet app to pay',
                'Webhook confirms payment — cashier notified within 2 seconds',
                'Transaction auto-reconciled against POS invoice',
              ].map((step, i) => (
                <div key={i} className="flex items-start gap-2.5">
                  <div className="w-5 h-5 rounded-full bg-cyan-50 text-cyan-600 text-[10px] font-bold flex items-center justify-center flex-shrink-0 mt-0.5">{i + 1}</div>
                  <span className="text-xs text-slate-600 leading-relaxed">{step}</span>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-5 bg-gradient-to-br from-cyan-50 to-emerald-50 border-cyan-100">
            <div className="flex items-center gap-2 mb-2">
              <WalletIcon className="w-4 h-4 text-cyan-700" />
              <span className="text-sm font-semibold text-slate-800">POS REST API Integration</span>
            </div>
            <p className="text-xs text-slate-600 mb-3">Legacy POS systems can query transaction status programmatically:</p>
            <div className="p-3 rounded-lg bg-slate-900 text-xs font-mono text-cyan-300 overflow-x-auto">
              <div className="text-slate-500">GET /api/v1/transactions/{'{reference}'}</div>
              <div className="text-slate-500">Authorization: Bearer rk_live_•••</div>
              <div className="text-slate-500">→ {'{ "status": "paid", "amount": 25000 }'}</div>
            </div>
          </Card>
        </div>
      </div>

      {generated && (
        <Card className="p-4 flex items-center gap-3 bg-emerald-50 border-emerald-200">
          <Check className="w-5 h-5 text-emerald-600" />
          <span className="text-sm text-emerald-700">QR code generated successfully. Present to customer for scanning via {walletMeta[wallet].name}.</span>
        </Card>
      )}
    </div>
  );
}
