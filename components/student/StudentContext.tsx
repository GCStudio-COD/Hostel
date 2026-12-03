'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';

export type TabType = 'overview' | 'room' | 'fees' | 'attendance' | 'maintenance' | 'mess' | 'notices';

export interface DailyQuest {
  id: string;
  title: string;
  desc: string;
  xp: number;
  gems: number;
  isCompleted: boolean;
  isClaimed: boolean;
  category: 'CURFEW' | 'ATTENDANCE' | 'FINANCE' | 'COMMUNITY';
}

interface StudentContextType {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;

  // Gamification Player State
  userLevel: number;
  userXP: number;
  maxXP: number;
  streakDays: number;
  blossomGems: number;
  quests: DailyQuest[];
  claimQuest: (id: string) => void;
  redeemPerk: (perkName: string, cost: number) => void;
  awardXP: (xp: number, gems: number, reason: string) => void;

  // Modals state
  isGatePassModalOpen: boolean;
  setIsGatePassModalOpen: (open: boolean) => void;
  isServiceModalOpen: boolean;
  setIsServiceModalOpen: (open: boolean) => void;
  isPayModalOpen: boolean;
  setIsPayModalOpen: (open: boolean) => void;

  // Toast notification
  actionSuccessMessage: string | null;
  triggerSuccess: (msg: string) => void;

  // Wi-Fi copy
  copiedWifi: boolean;
  handleCopyWifi: () => void;

  // Maintenance form state
  serviceCategory: string;
  setServiceCategory: (cat: string) => void;
  serviceUrgency: 'Normal' | 'High' | 'Emergency';
  setServiceUrgency: (urg: 'Normal' | 'High' | 'Emergency') => void;
  serviceDesc: string;
  setServiceDesc: (desc: string) => void;

  // Payment form state
  payMethod: 'UPI' | 'NetBanking' | 'Card';
  setPayMethod: (mode: 'UPI' | 'NetBanking' | 'Card') => void;
}

const StudentContext = createContext<StudentContextType | undefined>(undefined);

const INITIAL_QUESTS: DailyQuest[] = [
  {
    id: 'quest-turnstile',
    title: 'Morning Gate Check-In',
    desc: 'Clock in at turnstile biometric scanner before 09:00 AM',
    xp: 50,
    gems: 15,
    isCompleted: true,
    isClaimed: false,
    category: 'ATTENDANCE',
  },
  {
    id: 'quest-rent',
    title: 'Treasury Perfection',
    desc: 'Maintain zero dues on your student room ledger for the semester',
    xp: 300,
    gems: 50,
    isCompleted: true,
    isClaimed: true,
    category: 'FINANCE',
  },
  {
    id: 'quest-curfew',
    title: 'Night Curfew Guardian',
    desc: 'Safe clock-in turnstile return before the 22:00 PM curfew bell',
    xp: 100,
    gems: 25,
    isCompleted: false,
    isClaimed: false,
    category: 'CURFEW',
  },
  {
    id: 'quest-tavern',
    title: 'Tavern Taste-Tester',
    desc: 'Check today’s grand dining hall specials & rate lunch',
    xp: 25,
    gems: 10,
    isCompleted: true,
    isClaimed: false,
    category: 'COMMUNITY',
  },
];

export function StudentProvider({ children }: { children: ReactNode }) {
  const [activeTab, setActiveTab] = useState<TabType>('overview');

  // Gamification Player Stats
  const [userLevel, setUserLevel] = useState(14);
  const [userXP, setUserXP] = useState(2850);
  const [maxXP] = useState(3000);
  const [streakDays, setStreakDays] = useState(18);
  const [blossomGems, setBlossomGems] = useState(450);
  const [quests, setQuests] = useState<DailyQuest[]>(INITIAL_QUESTS);

  // Modals
  const [isGatePassModalOpen, setIsGatePassModalOpen] = useState(false);
  const [isServiceModalOpen, setIsServiceModalOpen] = useState(false);
  const [isPayModalOpen, setIsPayModalOpen] = useState(false);
  const [actionSuccessMessage, setActionSuccessMessage] = useState<string | null>(null);

  // Copy Wi-Fi
  const [copiedWifi, setCopiedWifi] = useState(false);

  // Maintenance form
  const [serviceCategory, setServiceCategory] = useState('Air Conditioning / Split AC Cooling');
  const [serviceUrgency, setServiceUrgency] = useState<'Normal' | 'High' | 'Emergency'>('Normal');
  const [serviceDesc, setServiceDesc] = useState('');

  // Payment form
  const [payMethod, setPayMethod] = useState<'UPI' | 'NetBanking' | 'Card'>('UPI');

  const triggerSuccess = (msg: string) => {
    setActionSuccessMessage(msg);
    setTimeout(() => setActionSuccessMessage(null), 3500);
  };

  const claimQuest = (id: string) => {
    const target = quests.find((q) => q.id === id);
    if (!target || target.isClaimed || !target.isCompleted) return;

    setQuests((prev) =>
      prev.map((q) => (q.id === id ? { ...q, isClaimed: true } : q))
    );

    const newXp = userXP + target.xp;
    if (newXp >= maxXP) {
      setUserLevel((l) => l + 1);
      setUserXP(newXp - maxXP);
      triggerSuccess(`LEVEL UP! You reached Level ${userLevel + 1}! Claimed +${target.xp} XP & +${target.gems} Gems!`);
    } else {
      setUserXP(newXp);
      triggerSuccess(`Quest Claimed! +${target.xp} XP & +${target.gems} Gems added to your vault!`);
    }
    setBlossomGems((g) => g + target.gems);
  };

  const redeemPerk = (perkName: string, cost: number) => {
    if (blossomGems < cost) {
      triggerSuccess(`Need ${cost - blossomGems} more gems to unlock ${perkName}! Complete daily quests!`);
      return;
    }
    setBlossomGems((g) => g - cost);
    triggerSuccess(`Perk Unlocked: ${perkName}! Check your inventory badge!`);
  };

  const awardXP = (xp: number, gems: number, reason: string) => {
    const newXp = userXP + xp;
    if (newXp >= maxXP) {
      setUserLevel((l) => l + 1);
      setUserXP(newXp - maxXP);
      triggerSuccess(`LEVEL UP! You reached Level ${userLevel + 1}! ${reason} (+${xp} XP, +${gems} Gems)`);
    } else {
      setUserXP(newXp);
      triggerSuccess(`${reason} (+${xp} XP, +${gems} Gems)`);
    }
    if (gems > 0) {
      setBlossomGems((g) => g + gems);
    }
  };

  const handleCopyWifi = () => {
    navigator.clipboard?.writeText('Saltmere#Secure5G');
    setCopiedWifi(true);
    triggerSuccess('Wi-Fi 5G Key copied! Network: Blossom#Girls5G');
    setTimeout(() => setCopiedWifi(false), 2000);
  };

  return (
    <StudentContext.Provider
      value={{
        activeTab,
        setActiveTab,
        userLevel,
        userXP,
        maxXP,
        streakDays,
        blossomGems,
        quests,
        claimQuest,
        redeemPerk,
        awardXP,
        isGatePassModalOpen,
        setIsGatePassModalOpen,
        isServiceModalOpen,
        setIsServiceModalOpen,
        isPayModalOpen,
        setIsPayModalOpen,
        actionSuccessMessage,
        triggerSuccess,
        copiedWifi,
        handleCopyWifi,
        serviceCategory,
        setServiceCategory,
        serviceUrgency,
        setServiceUrgency,
        serviceDesc,
        setServiceDesc,
        payMethod,
        setPayMethod,
      }}
    >
      {children}
    </StudentContext.Provider>
  );
}

export function useStudent() {
  const context = useContext(StudentContext);
  if (!context) {
    throw new Error('useStudent must be used within a StudentProvider');
  }
  return context;
}
