import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Clock, CheckCircle2, AlertCircle, RefreshCw, Zap } from 'lucide-react';

export const AutomationLogView: React.FC = () => {
  const { automationLogs } = useApp();
  const [selectedStatus, setSelectedStatus] = useState('All Statuses');

  const filteredLogs = automationLogs.filter(log => {
    if (selectedStatus === 'All Statuses') return true;
    return log.status === selectedStatus.toLowerCase();
  });

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-white tracking-tight">Automation History</h1>
        <p className="text-xs text-neutral-400 mt-0.5">Complete log of all automated workflows.</p>
      </div>

      <div className="flex items-center justify-between gap-4">
        <select
          value={selectedStatus}
          onChange={(e) => setSelectedStatus(e.target.value)}
          className="bg-[#141414] border border-white/10 rounded-xl px-3 py-2 text-xs text-neutral-300 focus:outline-none focus:border-red-500 cursor-pointer"
        >
          <option value="All Statuses">All Statuses</option>
          <option value="success">Success</option>
          <option value="running">Running</option>
          <option value="failed">Failed</option>
        </select>
      </div>

      <div className="glass-panel rounded-2xl p-6 border border-white/10">
        {filteredLogs.length > 0 ? (
          <div className="space-y-3">
            {filteredLogs.map((log) => (
              <div key={log.id} className="p-4 rounded-xl bg-[#141414] border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white">{log.workflowName}</div>
                    <div className="text-[11px] text-neutral-400 mt-0.5">{log.details}</div>
                    <div className="text-[10px] text-neutral-500 mt-1">Trigger: {log.trigger}</div>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 text-[10px] font-semibold uppercase">
                    {log.status}
                  </span>
                  <div className="text-[9px] text-neutral-500 mt-1">
                    {new Date(log.executedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <Clock className="w-10 h-10 text-neutral-600 mx-auto mb-3" />
            <h3 className="text-sm font-semibold text-white">No automation logs found</h3>
            <p className="text-xs text-neutral-400 mt-1">Workflow runs and automated tasks will be recorded here.</p>
          </div>
        )}
      </div>
    </div>
  );
};
