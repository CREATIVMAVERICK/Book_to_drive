import React from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Sparkles, 
  Calendar, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  Car, 
  Users, 
  FileText, 
  IndianRupee, 
  ArrowRight,
  TrendingUp,
  Activity,
  Flame
} from 'lucide-react';
import { LiveAnimatedRoad } from '../common/LiveAnimatedRoad';

export const DashboardOverview: React.FC = () => {
  const { leads, testDrives, sales, financeApps, documents, vehicles, setDealerTab } = useApp();

  const highPriorityLeads = leads.filter(l => l.status === 'New' || l.status === 'Qualified').length;
  const pendingFinance = financeApps.filter(f => f.status === 'Draft' || f.status === 'Submitted' || f.status === 'Underwriting').length;
  const scheduledDrives = testDrives.filter(t => t.status === 'Scheduled').length;
  const readyForDelivery = sales.filter(s => s.status === 'Ready for Delivery' || s.status === 'Approved').length;

  const focusCards = [
    {
      count: 2,
      label: 'Follow-Ups Due',
      desc: 'Customers waiting for your response',
      tab: 'leads' as const
    },
    {
      count: scheduledDrives || 1,
      label: "Today's Appointments",
      desc: 'Test drives scheduled today',
      tab: 'leads' as const
    },
    {
      count: pendingFinance || 3,
      label: 'Pending Finance',
      desc: 'Awaiting approval',
      tab: 'finance' as const
    },
    {
      count: documents.length || 0,
      label: 'Documents to Verify',
      desc: 'Total documents on file',
      tab: 'documents' as const
    },
    {
      count: readyForDelivery || 1,
      label: 'Ready for Delivery',
      desc: 'Awaiting delivery handoff',
      tab: 'sales' as const
    },
    {
      count: highPriorityLeads || 2,
      label: 'High Priority Leads',
      desc: 'Need immediate attention',
      tab: 'leads' as const
    },
    {
      count: 0,
      label: 'Overdue Tasks',
      desc: 'Open leads > 7 days old',
      tab: 'leads' as const
    }
  ];

  return (
    <div className="relative p-4 sm:p-6 lg:p-8 space-y-8 max-w-7xl mx-auto road-perspective-bg overflow-hidden min-h-[calc(100vh-80px)] rounded-3xl">
      {/* Immersive Road Perspective Effect */}
      <div className="road-lines opacity-20"></div>
      
      {/* Page Title */}
      <div className="relative z-10">
        <h1 className="text-2xl font-bold text-white tracking-tight">Dealership Workflow Dashboard</h1>
        <p className="text-xs text-neutral-400 mt-0.5">BookToDrive India at a glance — leads, test drives, F&I approvals, and showroom deliveries.</p>
      </div>

      {/* Welcome & Morning Briefing Card (PDF Page 5) */}
      <div className="glass-panel rounded-2xl p-6 border border-white/10 relative overflow-hidden">
        {/* Ambient Road Perspective in Dashboard Briefing */}
        <div className="absolute right-0 bottom-0 w-96 h-full pointer-events-none opacity-20 flex justify-end">
          <LiveAnimatedRoad variant="card" speed="cruising" className="w-full h-full" />
        </div>

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-start justify-between gap-4 mb-5">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-red-500/20 text-red-400 flex items-center justify-center shrink-0 mt-0.5">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[10px] font-bold text-red-400 uppercase tracking-wider mb-0.5">AI BRIEFING</div>
              <h2 className="text-base sm:text-lg font-bold text-white">
                Welcome back to BookToDrive India Hub.
              </h2>
            </div>
          </div>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] text-neutral-400 self-start">
            <Calendar className="w-3.5 h-3.5" />
            <span>Friday, Jul 10</span>
          </div>
        </div>

        {/* Overnight Stats Pills */}
        <div className="flex flex-wrap items-center gap-2 mb-6 text-xs text-neutral-300">
          <span className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/5 flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-500"></span>
            0 new enquiries overnight
          </span>
          <span className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/5 flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
            1 customers scheduled today
          </span>
          <span className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/5 flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
            3 finance approvals pending
          </span>
          <span className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/5 flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400"></span>
            1 vehicles ready for delivery
          </span>
          <span className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/5 flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-red-400"></span>
            2 customers need follow-up
          </span>
        </div>

        {/* AI Recommendation Banner */}
        <div className="bg-[#141414] rounded-xl p-3.5 border border-white/5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="px-2 py-0.5 rounded bg-red-500/20 text-red-400 text-[10px] font-bold uppercase tracking-wider">
              AI RECOMMENDATION
            </div>
            <span className="text-[10px] text-neutral-500 font-mono">82% confidence</span>
          </div>
          <p className="text-xs text-neutral-300 flex-1 sm:px-4">
            Review your pending leads and prioritize high-priority follow-ups before noon.
          </p>
          <button
            onClick={() => setDealerTab('leads')}
            className="px-3 py-1 rounded-lg bg-[#E53E3E] hover:bg-red-600 text-white text-xs font-semibold shrink-0 cursor-pointer flex items-center gap-1"
          >
            <span>View Details</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* TODAY'S FOCUS - Actionable Priorities (PDF Page 5) */}
      <div>
        <div className="text-xs font-bold text-white uppercase tracking-wider mb-4 flex items-center gap-2">
          <span>TODAY'S FOCUS</span>
          <span className="text-neutral-500 font-normal normal-case">— Actionable priorities</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3">
          {focusCards.map((c, i) => (
            <div
              key={i}
              onClick={() => setDealerTab(c.tab)}
              className="glass-panel rounded-xl p-3.5 border border-white/5 hover:border-red-500/30 transition-all cursor-pointer flex flex-col justify-between"
            >
              <div>
                <div className="text-2xl font-black text-white mb-1">{c.count}</div>
                <div className="text-xs font-bold text-white mb-0.5">{c.label}</div>
                <div className="text-[10px] text-neutral-400 leading-tight mb-3">{c.desc}</div>
              </div>
              <div className="text-[10px] text-red-400 font-semibold flex items-center gap-1">
                <span>Open</span>
                <ArrowRight className="w-2.5 h-2.5" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Split: Business Health Score & Live Activity (PDF Page 5) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Business Health Score */}
        <div className="lg:col-span-6 glass-panel rounded-2xl p-6 border border-white/10 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-red-400" />
              <h3 className="font-bold text-sm text-white">Business Health Score</h3>
            </div>
            <span className="px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20 text-[10px] font-semibold">
              Needs Attention
            </span>
          </div>

          {/* Radial Arc Gauge */}
          <div className="py-6 flex flex-col items-center justify-center">
            <div className="relative w-40 h-24 flex items-end justify-center overflow-hidden">
              <div className="w-40 h-40 rounded-full border-[10px] border-neutral-800 border-t-[#E53E3E] border-r-amber-500 absolute top-0 transform -rotate-45"></div>
              <div className="relative z-10 text-center pb-2">
                <div className="text-3xl font-black text-white">36%</div>
                <div className="text-[10px] text-neutral-400">Target: 85%</div>
              </div>
            </div>
            <p className="text-xs text-neutral-400 text-center mt-3 max-w-xs">
              Conversion rate is impacted by 2 uncontacted leads and pending finance documents.
            </p>
          </div>
        </div>

        {/* Live Activity Feed */}
        <div className="lg:col-span-6 glass-panel rounded-2xl p-6 border border-white/10">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
              <h3 className="font-bold text-sm text-white">Live Activity</h3>
            </div>
            <span className="text-[10px] font-mono text-neutral-500 uppercase">Live</span>
          </div>

          <div className="space-y-3">
            <div className="p-3 rounded-xl bg-[#141414] border border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-blue-500/10 text-blue-400 flex items-center justify-center shrink-0">
                  <Users className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-white">Website enquiry received</div>
                  <div className="text-[10px] text-neutral-400">Hamza • 24m ago</div>
                </div>
              </div>
              <span className="px-2 py-0.5 rounded bg-blue-500/10 text-blue-400 text-[10px] font-semibold">New</span>
            </div>

            <div className="p-3 rounded-xl bg-[#141414] border border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-white">Vehicle delivered</div>
                  <div className="text-[10px] text-neutral-400">Rohan Verma (Innova Crysta) • 2d ago</div>
                </div>
              </div>
              <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 text-[10px] font-semibold">Delivered</span>
            </div>

            <div className="p-3 rounded-xl bg-[#141414] border border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-amber-500/10 text-amber-400 flex items-center justify-center shrink-0">
                  <IndianRupee className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-white">Finance approval granted</div>
                  <div className="text-[10px] text-neutral-400">HDFC Auto Finance (₹9.25 Lakh) • 3d ago</div>
                </div>
              </div>
              <span className="px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 text-[10px] font-semibold">Approved</span>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
