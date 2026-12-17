import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  X,
  Bell,
  CheckCircle2,
  AlertCircle,
  Clock,
  Trash2,
  CheckCheck,
  Calendar,
  IndianRupee,
  UserPlus
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NotificationsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const NotificationsDrawer: React.FC<NotificationsDrawerProps> = ({ isOpen, onClose }) => {
  const {
    notifications,
    markNotificationRead,
    markAllNotificationsRead,
    deleteNotification,
    setDealerTab
  } = useApp();

  const [filter, setFilter] = useState<'all' | 'unread'>('all');

  if (!isOpen) return null;

  const filteredNotifications = notifications.filter((n) => {
    if (filter === 'unread') return !n.read;
    return true;
  });

  const handleNotificationClick = (n: any) => {
    markNotificationRead(n.id);
    if (n.type === 'lead') setDealerTab('leads');
    else if (n.type === 'test_drive') setDealerTab('test-drives');
    else if (n.type === 'sale') setDealerTab('sales');
    else if (n.type === 'finance') setDealerTab('finance');
    else if (n.type === 'system') setDealerTab('dashboard');
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-hidden glass-modal-backdrop flex justify-end">
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="relative w-full max-w-md glass-panel border-r-0 border-t-0 border-b-0 border-l border-white/10 h-full flex flex-col shadow-2xl text-neutral-200"
        >
          {/* Header */}
          <div className="p-5 glass-header flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-red-600/10 border border-red-500/30 flex items-center justify-center text-red-400">
                <Bell className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-black text-white text-sm uppercase font-mono">Dealership Alerts</h3>
                <p className="text-[11px] text-neutral-400 font-mono">
                  {notifications.filter((n) => !n.read).length} unread updates
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={markAllNotificationsRead}
                className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-neutral-300 hover:text-white text-xs transition-colors cursor-pointer"
                title="Mark all as read"
              >
                <CheckCheck className="w-4 h-4" />
              </button>
              <button
                onClick={onClose}
                className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-neutral-300 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Filter Pills */}
          <div className="p-3 border-b border-white/5 flex items-center gap-2 bg-white/[0.02]">
            <button
              onClick={() => setFilter('all')}
              className={`px-3 py-1 rounded-lg text-xs font-semibold font-mono transition-colors cursor-pointer border ${
                filter === 'all'
                  ? 'bg-white text-black border-white'
                  : 'bg-white/5 border-white/10 text-neutral-400 hover:text-white'
              }`}
            >
              All Alerts ({notifications.length})
            </button>
            <button
              onClick={() => setFilter('unread')}
              className={`px-3 py-1 rounded-lg text-xs font-semibold font-mono transition-colors cursor-pointer border ${
                filter === 'unread'
                  ? 'accent-gradient text-white border-red-500/50 glow-red'
                  : 'bg-white/5 border-white/10 text-neutral-400 hover:text-white'
              }`}
            >
              Unread ({notifications.filter((n) => !n.read).length})
            </button>
          </div>

          {/* List */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {filteredNotifications.length > 0 ? (
              filteredNotifications.map((notif) => (
                <div
                  key={notif.id}
                  onClick={() => handleNotificationClick(notif)}
                  className={`p-4 rounded-xl border transition-all cursor-pointer relative group ${
                    !notif.read
                      ? 'glass-card border-orange-500/40 hover:border-orange-500/80 shadow-md glow-orange'
                      : 'glass-card hover:glass-card-hover border-white/5 text-neutral-400'
                  }`}
                >
                  {!notif.read && (
                    <div className="absolute top-4 right-4 w-2 h-2 rounded-full bg-orange-500 animate-pulse"></div>
                  )}

                  <div className="flex items-start gap-3">
                    <div className="mt-0.5">
                      {notif.type === 'test_drive' && <Calendar className="w-4 h-4 text-orange-400" />}
                      {notif.type === 'lead' && <UserPlus className="w-4 h-4 text-emerald-400" />}
                      {notif.type === 'sale' && <IndianRupee className="w-4 h-4 text-purple-400" />}
                      {notif.type === 'finance' && <IndianRupee className="w-4 h-4 text-blue-400" />}
                      {notif.type === 'system' && <AlertCircle className="w-4 h-4 text-amber-400" />}
                    </div>

                    <div className="flex-1 pr-4">
                      <h4
                        className={`text-xs font-bold ${
                          !notif.read ? 'text-white' : 'text-neutral-300'
                        }`}
                      >
                        {notif.title}
                      </h4>
                      <p className="text-xs text-neutral-400 mt-1 leading-snug">{notif.message}</p>
                      <div className="text-[10px] text-neutral-400 mt-2 font-mono">{notif.timestamp}</div>
                    </div>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteNotification(notif.id);
                      }}
                      className="opacity-0 group-hover:opacity-100 p-1 hover:text-red-400 text-neutral-400 transition-opacity"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-12 text-neutral-400 text-xs font-mono">
                No notifications in this view.
              </div>
            )}
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
};
