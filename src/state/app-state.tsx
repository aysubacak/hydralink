import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';

import {
  badges as initialBadges,
  borrowPools,
  borrowStepMinutes,
  poolMinimumMinutes,
  firstShowerReferenceMinutes,
  litersPerMinute,
  minimumTargetMinutes,
  showerTargetMinutes,
  targetStepSeconds,
  stats as initialStats,
  user as initialUser,
  weeklyStatus as initialWeekly,
  type Badge,
  type DeviceType,
  type DropState,
  type PoolKey,
  type ShowerArea,
  type UserProfile,
} from '@/data/mock';

export type TargetChange = 'baseline' | 'lowered' | 'same';

export interface ShowerResult {
  seconds: number;
  /** Target + borrowed time that this shower was measured against. */
  targetSeconds: number;
  /** Target for the next shower, after the adaptive rule. */
  nextTargetSeconds: number;
  targetChange: TargetChange;
  /** Minutes given to the Community Pool by finishing early (Time Donor). */
  donatedMinutes: number;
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
  /** Current personal target in seconds. undefined = no baseline yet (first shower). */
  targetSeconds?: number;
  /** Reference length of the first (baseline) shower. */
  referenceSeconds: number;
  bonusSeconds: number;
  poolMinutes: Record<PoolKey, number>;
  pairedDevices: PairedDevice[];
  lastShower?: ShowerResult;
  /** newUser: came through setup, so the first shower records a baseline. */
  finishOnboarding: (newUser?: boolean) => void;
  updateUser: (patch: Partial<UserProfile>) => void;
  addDevice: (device: PairedDevice) => void;
  /** Borrows time once per shower. Returns the minutes borrowed (0 if already borrowed). */
  borrowTime: (pool: PoolKey) => number;
  completeShower: (seconds: number, area: ShowerArea, cabin?: number) => ShowerResult;
}

const AppStateContext = createContext<AppState | null>(null);

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [onboarded, setOnboarded] = useState(false);
  const [user, setUser] = useState(initialUser);
  const [weeklyStatus, setWeeklyStatus] = useState(initialWeekly);
  const [stats, setStats] = useState(initialStats);
  const [badges, setBadges] = useState(initialBadges);
  const [targetSeconds, setTargetSeconds] = useState<number | undefined>(Math.round(showerTargetMinutes * 60));
  const [bonusSeconds, setBonusSeconds] = useState(0);
  const [poolMinutes, setPoolMinutes] = useState<Record<PoolKey, number>>({
    community: borrowPools.community.minutes,
    room: borrowPools.room.minutes,
  });
  const [pairedDevices, setPairedDevices] = useState<PairedDevice[]>([]);
  const [lastShower, setLastShower] = useState<ShowerResult>();

  const value = useMemo<AppState>(
    () => ({
      onboarded,
      user,
      weeklyStatus,
      stats,
      badges,
      targetSeconds,
      referenceSeconds: firstShowerReferenceMinutes * 60,
      bonusSeconds,
      poolMinutes,
      pairedDevices,
      lastShower,
      finishOnboarding: (newUser) => {
        if (newUser) setTargetSeconds(undefined);
        setOnboarded(true);
      },
      updateUser: (patch) => setUser((u) => ({ ...u, ...patch })),
      addDevice: (device) => setPairedDevices((list) => [...list, device]),
      borrowTime: (pool) => {
        if (bonusSeconds > 0) return 0;
        const minutes = borrowStepMinutes;
        setPoolMinutes((p) => ({ ...p, [pool]: Math.max(poolMinimumMinutes, p[pool] - minutes) }));
        setBonusSeconds((s) => s + minutes * 60);
        setBadges((list) =>
          list.map((b) => (b.id === 'brave-request' ? { ...b, earned: true, progress: 1 } : b)),
        );
        return minutes;
      },
      completeShower: (seconds, area, cabin) => {
        const isBaseline = targetSeconds === undefined;
        const base = isBaseline ? firstShowerReferenceMinutes * 60 : targetSeconds;
        const measuredAgainst = base + bonusSeconds;
        const litersUsed = Math.round((seconds / 60) * litersPerMinute);
        const targetLiters = Math.round((measuredAgainst / 60) * litersPerMinute);
        const litersSaved = Math.max(0, targetLiters - litersUsed);
        const earnedDrop = seconds <= measuredAgainst;

        // Adaptive target
        const floor = minimumTargetMinutes * 60;
        let nextTargetSeconds: number;
        let targetChange: TargetChange;
        if (isBaseline) {
          nextTargetSeconds = Math.max(floor, seconds - targetStepSeconds);
          targetChange = 'baseline';
        } else if (earnedDrop) {
          nextTargetSeconds = Math.max(floor, base - targetStepSeconds);
          targetChange = 'lowered';
        } else {
          nextTargetSeconds = base;
          targetChange = 'same';
        }

        // Time Donor: whole minutes left over go to the Community Pool
        const donatedMinutes = !isBaseline && earnedDrop ? Math.floor((measuredAgainst - seconds) / 60) : 0;
        if (donatedMinutes > 0) {
          setPoolMinutes((p) => ({ ...p, community: p.community + donatedMinutes }));
        }

        setBadges((list) =>
          list.map((b) => {
            if (b.id === 'mindful-starter' && earnedDrop) return { ...b, earned: true, progress: 1 };
            if (b.id === 'time-donor' && donatedMinutes >= 2 && !b.earned) {
              const progress = Math.min(1, Math.round((b.progress + 1 / 3) * 100) / 100);
              return { ...b, progress, earned: progress >= 0.99 };
            }
            return b;
          }),
        );

        const result: ShowerResult = {
          seconds,
          targetSeconds: measuredAgainst,
          nextTargetSeconds,
          targetChange,
          donatedMinutes,
          litersUsed,
          litersSaved,
          earnedDrop,
          area,
          cabin,
        };
        setTargetSeconds(nextTargetSeconds);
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
    [onboarded, user, weeklyStatus, stats, badges, targetSeconds, bonusSeconds, poolMinutes, pairedDevices, lastShower],
  );

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
}

export function useAppState() {
  const ctx = useContext(AppStateContext);
  if (!ctx) throw new Error('useAppState must be used inside AppStateProvider');
  return ctx;
}
