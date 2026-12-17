import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';

import {
  badges as initialBadges,
  litersPerMinute,
  showerTargetMinutes,
  stats as initialStats,
  user as initialUser,
  weeklyStatus as initialWeekly,
  type Badge,
  type DeviceType,
  type DropState,
  type ShowerArea,
  type UserProfile,
} from '@/data/mock';

export interface ShowerResult {
  seconds: number;
  targetSeconds: number;
  litersUsed: number;
  litersSaved: number;
  earnedDrop: boolean;
  area: ShowerArea;
  cabin?: number;
}

export interface PairedDevice {
  id: string;
  name: string;
  type: DeviceType;
  location: string;
}

interface AppState {
  onboarded: boolean;
  user: UserProfile;
  weeklyStatus: DropState[];
  stats: typeof initialStats;
  badges: Badge[];
  targetMinutes: number;
  bonusSeconds: number;
  pairedDevices: PairedDevice[];
  lastShower?: ShowerResult;
  finishOnboarding: () => void;
  updateUser: (patch: Partial<UserProfile>) => void;
  addDevice: (device: PairedDevice) => void;
  borrowTime: (seconds: number) => void;
  completeShower: (seconds: number, area: ShowerArea, cabin?: number) => ShowerResult;
}

const AppStateContext = createContext<AppState | null>(null);

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [onboarded, setOnboarded] = useState(false);
  const [user, setUser] = useState(initialUser);
  const [weeklyStatus, setWeeklyStatus] = useState(initialWeekly);
  const [stats, setStats] = useState(initialStats);
  const [badges, setBadges] = useState(initialBadges);
  const [bonusSeconds, setBonusSeconds] = useState(0);
  const [pairedDevices, setPairedDevices] = useState<PairedDevice[]>([]);
  const [lastShower, setLastShower] = useState<ShowerResult>();

  const value = useMemo<AppState>(
    () => ({
      onboarded,
      user,
      weeklyStatus,
      stats,
      badges,
      targetMinutes: showerTargetMinutes,
      bonusSeconds,
      pairedDevices,
      lastShower,
      finishOnboarding: () => setOnboarded(true),
      updateUser: (patch) => setUser((u) => ({ ...u, ...patch })),
      addDevice: (device) => setPairedDevices((list) => [...list, device]),
      borrowTime: (seconds) => {
        setBonusSeconds((s) => s + seconds);
        setBadges((list) =>
          list.map((b) => (b.id === 'brave-request' ? { ...b, earned: true, progress: 1 } : b)),
        );
      },
      completeShower: (seconds, area, cabin) => {
        const targetSeconds = Math.round(showerTargetMinutes * 60) + bonusSeconds;
        const litersUsed = Math.round((seconds / 60) * litersPerMinute);
        const targetLiters = Math.round((targetSeconds / 60) * litersPerMinute);
        const litersSaved = Math.max(0, targetLiters - litersUsed);
        const earnedDrop = seconds <= targetSeconds;
        const result: ShowerResult = {
          seconds,
          targetSeconds,
          litersUsed,
          litersSaved,
          earnedDrop,
          area,
          cabin,
        };
        setWeeklyStatus((w): DropState[] => [...w, earnedDrop ? 'saved' : 'over'].slice(-7) as DropState[]);
        setStats((s) => ({
          ...s,
          litersSaved: s.litersSaved + litersSaved,
          totalLitersConsumed: s.totalLitersConsumed + litersUsed,
          blueDrops: s.blueDrops + (earnedDrop ? 1 : 0),
        }));
        setBonusSeconds(0);
        setLastShower(result);
        return result;
      },
    }),
    [onboarded, user, weeklyStatus, stats, badges, bonusSeconds, pairedDevices, lastShower],
  );

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
}

export function useAppState() {
  const ctx = useContext(AppStateContext);
  if (!ctx) throw new Error('useAppState must be used inside AppStateProvider');
  return ctx;
}
