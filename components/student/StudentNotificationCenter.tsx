'use client';

import React, { useState, useEffect, useRef } from 'react';
import {
  Bell,
  CheckCheck,
  Wrench,
  CreditCard,
  Megaphone,
  Check,
  X,
  ChevronRight,
  Zap,
} from 'lucide-react';
import { useStudent, TabType } from './StudentContext';

export interface StudentNotificationItem {
  id: string;
  title: string;
  message: string;
  category: 'MAINTENANCE' | 'PAYMENT' | 'SYSTEM' | 'ADMISSION' | 'OCCUPANCY';
  urgency: 'LOW' | 'NORMAL' | 'HIGH' | 'EMERGENCY';
  createdAt: string;
  isRead: boolean;
  targetTab?: TabType;
}

export function StudentNotificationCenter() {
  const { setActiveTab, triggerSuccess } = useStudent();
  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState<StudentNotificationItem[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [filter, setFilter] = useState<'ALL' | 'MAINTENANCE' | 'PAYMENT' | 'SYSTEM'>('ALL');
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Fetch resident notifications from backend
  const fetchNotifications = async () => {
    try {
      const res = await fetch('/api/notifications/resident');
      if (!res.ok) return;
      const data = await res.json();
      setNotifications(data.notifications || []);
      setUnreadCount(data.unreadCount || 0);
    } catch (err) {
      console.warn('Could not connect to live backend notifications', err);
    }
  };

  useEffect(() => {
    fetchNotifications();
    const interval = setInterval(fetchNotifications, 25000);
    return () => clearInterval(interval);
  }, []);

  // Close when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const handleMarkAsRead = async (id: string, e?: React.MouseEvent) => {
    e?.stopPropagation();
    try {
      await fetch(`/api/notifications/${id}/read`, { method: 'POST' });
    } catch (err) {}
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, isRead: true } : n))
    );
    setUnreadCount((c) => Math.max(0, c - 1));
  };

  const handleMarkAllAsRead = async () => {
    try {
      await fetch('/api/notifications/mark-all-read', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ids: notifications.map((n) => n.id) }),
      });
    } catch (err) {}
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
    setUnreadCount(0);
    triggerSuccess('All alerts marked as read');
  };

  const handleItemClick = (notif: StudentNotificationItem) => {
    if (!notif.isRead) {
      handleMarkAsRead(notif.id);
    }
    if (notif.targetTab) {
      setActiveTab(notif.targetTab);
      triggerSuccess(`Navigated to ${notif.targetTab.toUpperCase()}`);
    }
    setIsOpen(false);
  };

  const filteredNotifs = notifications.filter((n) => {
    if (filter === 'ALL') return true;
    return n.category === filter;
  });

  const getRelativeTime = (isoString: string) => {
    try {
      const diffSec = Math.floor((Date.now() - new Date(isoString).getTime()) / 1000);
      if (diffSec < 60) return 'Just now';
      if (diffSec < 3600) return `${Math.floor(diffSec / 60)}m ago`;
      if (diffSec < 86400) return `${Math.floor(diffSec / 3600)}h ago`;
      return `${Math.floor(diffSec / 86400)}d ago`;
    } catch (e) {
      return 'Recently';
    }
  };

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Radar Trigger Glass Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 rounded-xl bg-slate-100/80 hover:bg-white border border-slate-200/70 text-slate-600 hover:text-slate-900 transition-colors duration-200 shadow-2xs active:scale-95 cursor-pointer backdrop-blur-md"
        title="Resident Notifications"
        aria-label="Resident Notifications"
      >
        <Bell className="w-4 h-4" />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 text-white text-[10px] font-bold flex items-center justify-center border-2 border-white shadow-xs">
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </button>

      {/* Frosted Glass Dropdown Panel */}
      {isOpen && (
        <div className="fixed inset-x-3 top-14 sm:absolute sm:inset-auto sm:right-0 sm:mt-2.5 sm:w-96 bg-white/90 backdrop-blur-2xl rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.12)] border border-white/80 overflow-hidden z-50 text-left animate-fadeIn max-h-[82vh] flex flex-col text-slate-800">
          {/* Header */}
          <div className="p-4 bg-slate-50/80 border-b border-slate-200/60 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center border border-indigo-100">
                <Bell className="w-4 h-4" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                    Resident Alerts
                  </h4>
                  {unreadCount > 0 && (
                    <span className="px-1.5 py-0.2 rounded-full bg-indigo-100 text-indigo-700 text-[9px] font-bold">
                      {unreadCount} new
                    </span>
                  )}
                </div>
                <p className="text-[10px] text-slate-500 leading-none mt-0.5 font-medium">
                  Hostel circulars &amp; ticket updates
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              {unreadCount > 0 && (
                <button
                  type="button"
                  onClick={handleMarkAllAsRead}
                  title="Mark all as read"
                  className="px-2.5 py-1 rounded-full bg-white hover:bg-slate-100 text-indigo-600 text-[10px] font-bold flex items-center gap-1 border border-slate-200 transition-colors cursor-pointer"
                >
                  <CheckCheck className="w-3.5 h-3.5" />
                  <span>Read all</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="p-1 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Filter Tabs */}
          <div className="px-3 py-2 bg-slate-50/50 border-b border-slate-200/60 flex items-center gap-1.5 overflow-x-auto text-[11px] font-semibold">
            {[
              { id: 'ALL', label: 'All Alerts' },
              { id: 'SYSTEM', label: 'Notices' },
              { id: 'MAINTENANCE', label: 'Repairs' },
              { id: 'PAYMENT', label: 'Billing' },
            ].map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id as any)}
                className={`px-3 py-1 rounded-full transition-all cursor-pointer text-xs font-semibold ${
                  filter === f.id
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'bg-white text-slate-600 border border-slate-200/60 hover:bg-slate-100'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* List Content */}
          <div className="max-h-[340px] overflow-y-auto divide-y divide-slate-100">
            {filteredNotifs.length === 0 ? (
              <div className="p-8 text-center">
                <div className="w-10 h-10 rounded-full bg-emerald-50 text-emerald-600 mx-auto flex items-center justify-center mb-2 border border-emerald-100">
                  <Check className="w-5 h-5" />
                </div>
                <p className="text-xs font-bold text-slate-800">All caught up!</p>
                <p className="text-[11px] text-slate-500 mt-0.5 font-medium">No unread alerts in this category</p>
              </div>
            ) : (
              filteredNotifs.map((n) => {
                let Icon = Megaphone;
                let iconColor = 'bg-purple-50 text-purple-600 border-purple-100';

                if (n.category === 'MAINTENANCE') {
                  Icon = Wrench;
                  iconColor = 'bg-amber-50 text-amber-600 border-amber-100';
                } else if (n.category === 'PAYMENT') {
                  Icon = CreditCard;
                  iconColor = 'bg-emerald-50 text-emerald-600 border-emerald-100';
                }

                return (
                  <div
                    key={n.id}
                    onClick={() => handleItemClick(n)}
                    className={`p-3.5 hover:bg-slate-50/80 transition-colors flex items-start gap-3 cursor-pointer group ${
                      !n.isRead ? 'bg-indigo-50/30' : ''
                    }`}
                  >
                    <div
                      className={`w-8 h-8 rounded-xl ${iconColor} border flex items-center justify-center shrink-0 shadow-2xs mt-0.5`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-1">
                        <h5 className="text-xs font-bold text-slate-900 leading-tight group-hover:text-indigo-600 transition-colors truncate">
                          {n.title}
                        </h5>
                        {!n.isRead && (
                          <span className="w-2 h-2 rounded-full bg-indigo-600 shrink-0 mt-1" />
                        )}
                      </div>

                      <p className="text-[11px] text-slate-600 leading-snug mt-1 line-clamp-2 font-medium">
                        {n.message}
                      </p>

                      <div className="flex items-center justify-between mt-2 pt-1.5 border-t border-slate-100 text-[10px]">
                        <span className="text-slate-400 font-mono">{getRelativeTime(n.createdAt)}</span>
                        <div className="flex items-center gap-2">
                          {!n.isRead && (
                            <button
                              type="button"
                              onClick={(e) => handleMarkAsRead(n.id, e)}
                              className="text-indigo-600 hover:text-indigo-700 font-bold cursor-pointer"
                            >
                              Clear
                            </button>
                          )}
                          {n.targetTab && (
                            <span className="text-indigo-600 font-bold flex items-center gap-0.5 group-hover:translate-x-0.5 transition-transform">
                              <span>Open</span>
                              <ChevronRight className="w-3 h-3" />
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Footer */}
          <div className="p-3 px-4 bg-slate-50/80 border-t border-slate-200/60 flex items-center justify-between text-[10px] text-slate-500 font-medium">
            <span>Saltmere Residency Engine</span>
            <button
              type="button"
              onClick={fetchNotifications}
              className="font-bold text-indigo-600 hover:underline cursor-pointer"
            >
              Sync Live
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
