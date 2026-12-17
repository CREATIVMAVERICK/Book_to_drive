import React from 'react';

interface BadgeProps {
  status: string;
  size?: 'sm' | 'md';
  className?: string;
}

export const StatusBadge: React.FC<BadgeProps> = ({ status, size = 'md', className = '' }) => {
  const getStyle = () => {
    const s = status.toLowerCase();
    if (s === 'available' || s === 'completed' || s === 'approved' || s === 'delivered' || s === 'funded' || s === 'signed' || s === 'closed won') {
      return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30';
    }
    if (s === 'reserved' || s === 'negotiation' || s === 'underwriting' || s === 'pending signature' || s === 'qualified' || s === 'contacted') {
      return 'bg-amber-500/10 text-amber-400 border-amber-500/30';
    }
    if (s === 'sold' || s === 'high' || s === 'cancelled' || s === 'declined' || s === 'no show' || s === 'closed lost') {
      return 'bg-red-500/10 text-red-400 border-red-500/30';
    }
    if (s === 'new' || s === 'new deal' || s === 'scheduled' || s === 'submitted' || s === 'ready for delivery') {
      return 'bg-orange-500/10 text-orange-400 border-orange-500/30';
    }
    return 'bg-neutral-800 text-neutral-300 border-neutral-700';
  };

  const px = size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-2.5 py-1 text-xs tracking-wide uppercase font-semibold';

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border ${px} ${getStyle()} ${className}`}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-current"></span>
      {status}
    </span>
  );
};
