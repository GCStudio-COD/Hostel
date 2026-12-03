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
  const [nowMs, setNowMs] = useState<number>(0);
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
      setNowMs(Date.now());
    } catch (err) {
      console.warn('Could not connect to live backend notifications', err);
    }
  };

  useEffect(() => {
    let active = true;
    const load = async () => {
      try {
        const res = await fetch('/api/notifications/resident');
        if (!res.ok || !active) return;
        const data = await res.json();
        if (!active) return;
        setNotifications(data.notifications || []);
        setUnreadCount(data.unreadCount || 0);
        setNowMs(Date.now());
      } catch (err) {
        console.warn('Could not connect to live backend notifications', err);
      }
    };
    void load();
    const interval = setInterval(() => {
      void load();
    }, 25000);
    return () => {
      active = false;
      clearInterval(interval);
    };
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
    } catch {}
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
    } catch {}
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
    if (!nowMs) return 'Recently';
    try {
      const diffSec = Math.floor((nowMs - new Date(isoString).getTime()) / 1000);
      if (diffSec < 60) return 'Just now';
      if (diffSec < 3600) return `${Math.floor(diffSec / 60)}m ago`;
      if (diffSec < 86400) return `${Math.floor(diffSec / 3600)}h ago`;
      return `${Math.floor(diffSec / 86400)}d ago`;
    } catch {
      return 'Recently';
    }
  };

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Circular Notification Bell Button matching mockup */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="relative w-9 h-9 rounded-full bg-white hover:bg-[#FDF2F5] border border-[#EEDDE3] text-[#1E141A] hover:text-[#881844] transition-colors duration-150 active:scale-95 cursor-pointer flex items-center justify-center"
        title="Resident Notifications"
        aria-label="Resident Notifications"
      >
        <Bell className="w-4 h-4" />
        {unreadCount > 0 && (
          <span className="absolute -top-0.5 -right-0.5 min-w-[16px] h-[16px] px-1 rounded-full bg-[#6857B8] text-white text-[9px] font-bold flex items-center justify-center border-2 border-white">
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </button>

      {/* Clean Rose-Bordered Dropdown Panel */}
      {isOpen && (
        <div className="fixed inset-x-3 top-16 sm:absolute sm:inset-auto sm:right-0 sm:mt-2.5 sm:w-96 bg-white rounded-[22px] shadow-[0_16px_40px_rgba(136,24,68,0.12)] border border-[#EEDDE3] overflow-hidden z-50 text-left animate-fadeIn max-h-[82vh] flex flex-col text-[#1E141A]">
          {/* Header */}
          <div className="p-4 bg-[#FDF8FA] border-b border-[#F1E3E8] flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-[#FDF2F5] text-[#881844] flex items-center justify-center border border-[#EEDDE3]">
                <Bell className="w-4 h-4" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h4 className="text-xs font-bold text-[#1E141A] uppercase tracking-wider">
                    Resident Alerts
                  </h4>
                  {unreadCount > 0 && (
                    <span className="px-1.5 py-0.5 rounded-full bg-[#EFE9FD] text-[#5B3FD3] text-[9px] font-bold">
                      {unreadCount} new
                    </span>
                  )}
                </div>
                <p className="text-[10px] text-[#6E5A63] leading-none mt-0.5 font-medium">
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
                  className="px-2.5 py-1 rounded-full bg-white hover:bg-[#FDF2F5] text-[#881844] text-[10px] font-semibold flex items-center gap-1 border border-[#EEDDE3] transition-colors cursor-pointer"
                >
                  <CheckCheck className="w-3.5 h-3.5" />
                  <span>Read all</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="p-1 rounded-full hover:bg-[#FDF2F5] text-[#8B7580] hover:text-[#1E141A] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Filter Tabs */}
          <div className="px-3 py-2 bg-[#FAF5F7] border-b border-[#F1E3E8] flex items-center gap-1.5 overflow-x-auto text-[11px] font-semibold">
            {(
              [
                { id: 'ALL', label: 'All Alerts' },
                { id: 'SYSTEM', label: 'Notices' },
                { id: 'MAINTENANCE', label: 'Repairs' },
                { id: 'PAYMENT', label: 'Billing' },
              ] as const
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                className={`px-3 py-1 rounded-full transition-all cursor-pointer text-xs font-semibold ${
                  filter === f.id
                    ? 'bg-[#881844] text-white'
                    : 'bg-white text-[#6E5A63] border border-[#EEDDE3] hover:bg-[#FDF2F5]'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* List Content */}
          <div className="max-h-[340px] overflow-y-auto divide-y divide-[#F5EAEE]">
            {filteredNotifs.length === 0 ? (
              <div className="p-8 text-center">
                <div className="w-10 h-10 rounded-full bg-[#E5F7EC] text-[#1D7A47] mx-auto flex items-center justify-center mb-2 border border-[#C5EBD4]">
                  <Check className="w-5 h-5" />
                </div>
                <p className="text-xs font-bold text-[#1E141A]">All caught up!</p>
                <p className="text-[11px] text-[#6E5A63] mt-0.5 font-medium">
                  No unread alerts in this category
                </p>
              </div>
            ) : (
              filteredNotifs.map((n) => {
                let Icon = Megaphone;
                let iconColor = 'bg-[#EFE9FD] text-[#5B3FD3] border-[#DFD4FA]';

                if (n.category === 'MAINTENANCE') {
                  Icon = Wrench;
                  iconColor = 'bg-[#FDF3E3] text-[#9A5B13] border-[#F6DFB8]';
                } else if (n.category === 'PAYMENT') {
                  Icon = CreditCard;
                  iconColor = 'bg-[#E5F7EC] text-[#1D7A47] border-[#C5EBD4]';
                }

                return (
                  <div
                    key={n.id}
                    onClick={() => handleItemClick(n)}
                    className={`p-3.5 hover:bg-[#FDF2F5]/70 transition-colors flex items-start gap-3 cursor-pointer group ${
                      !n.isRead ? 'bg-[#FDF2F5]/40' : ''
                    }`}
                  >
                    <div
                      className={`w-8 h-8 rounded-xl ${iconColor} border flex items-center justify-center shrink-0 mt-0.5`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-1">
                        <h5 className="text-xs font-bold text-[#1E141A] leading-tight group-hover:text-[#881844] transition-colors truncate">
                          {n.title}
                        </h5>
                        {!n.isRead && (
                          <span className="w-2 h-2 rounded-full bg-[#881844] shrink-0 mt-1" />
                        )}
                      </div>

                      <p className="text-[11px] text-[#6E5A63] leading-snug mt-1 line-clamp-2 font-medium">
                        {n.message}
                      </p>

                      <div className="flex items-center justify-between mt-2 pt-1.5 border-t border-[#F5EAEE] text-[10px]">
                        <span className="text-[#8B7580] font-mono">{getRelativeTime(n.createdAt)}</span>
                        <div className="flex items-center gap-2">
                          {!n.isRead && (
                            <button
                              type="button"
                              onClick={(e) => handleMarkAsRead(n.id, e)}
                              className="text-[#881844] hover:underline font-semibold cursor-pointer"
                            >
                              Clear
                            </button>
                          )}
                          {n.targetTab && (
                            <span className="text-[#881844] font-semibold flex items-center gap-0.5 group-hover:translate-x-0.5 transition-transform">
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
          <div className="p-3 px-4 bg-[#FDF8FA] border-t border-[#F1E3E8] flex items-center justify-between text-[10px] text-[#6E5A63] font-medium">
            <span>Saltmere Residency Engine</span>
            <button
              type="button"
              onClick={fetchNotifications}
              className="font-semibold text-[#881844] hover:underline cursor-pointer"
            >
              Sync Live
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
