import { Activity, Shield, AlertTriangle, Info, XCircle } from 'lucide-react';
import { Card, Badge } from '@/components/ui';
import { formatDateTime, timeAgo } from '@/lib/format';
import { activityLogs } from '@/lib/mockData';
import { cn } from '@/lib/cn';

const levelMeta = {
  info: { icon: Info, color: 'text-cyan-600', bg: 'bg-cyan-50', label: 'Info' },
  warning: { icon: AlertTriangle, color: 'text-amber-600', bg: 'bg-amber-50', label: 'Warning' },
  critical: { icon: XCircle, color: 'text-red-600', bg: 'bg-red-50', label: 'Critical' },
};

export function ActivityPage() {
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-3 gap-4">
        {(['info', 'warning', 'critical'] as const).map((level) => {
          const count = activityLogs.filter((l) => l.level === level).length;
          const meta = levelMeta[level];
          return (
            <Card key={level} className="p-5">
              <div className={cn('w-10 h-10 rounded-lg flex items-center justify-center mb-3', meta.bg)}>
                <meta.icon className={cn('w-5 h-5', meta.color)} />
              </div>
              <div className="text-2xl font-bold text-slate-900">{count}</div>
              <div className="text-xs text-slate-400 mt-1">{meta.label} events</div>
            </Card>
          );
        })}
      </div>

      <Card className="overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-slate-600" />
            <h3 className="font-bold text-slate-900">Audit Log</h3>
          </div>
          <Badge className="bg-slate-100 text-slate-500">{activityLogs.length} events</Badge>
        </div>
        <div className="divide-y divide-slate-50">
          {activityLogs.map((log) => {
            const meta = levelMeta[log.level];
            return (
              <div key={log.id} className="px-5 py-4 flex items-start gap-3 hover:bg-slate-50/50 transition-colors">
                <div className={cn('w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0', meta.bg)}>
                  <meta.icon className={cn('w-4 h-4', meta.color)} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm text-slate-800">
                    <span className="font-semibold">{log.actor}</span>
                    <span className="text-slate-500"> {log.action} </span>
                    <span className="font-medium text-slate-700">{log.target}</span>
                  </div>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="text-xs text-slate-400">{formatDateTime(log.timestamp)}</span>
                    <span className="text-xs text-slate-300">·</span>
                    <span className="text-xs text-slate-400">{timeAgo(log.timestamp)}</span>
                  </div>
                </div>
                <Badge className={cn(meta.bg, meta.color)}>{meta.label}</Badge>
              </div>
            );
          })}
        </div>
      </Card>

      <Card className="p-5 bg-slate-50 border-slate-100">
        <div className="flex items-start gap-3">
          <Shield className="w-5 h-5 text-slate-400 flex-shrink-0 mt-0.5" />
          <p className="text-xs text-slate-500 leading-relaxed">
            All system actions are immutably logged for compliance and audit purposes. Logs are retained for 365 days on the Growth plan and indefinitely on the Enterprise plan. Export the full audit trail from the Reports page.
          </p>
        </div>
      </Card>
    </div>
  );
}
