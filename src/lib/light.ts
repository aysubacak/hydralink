import { Colors } from '@/constants/theme';
import { amberWindowMinutes } from '@/data/mock';

export type LightStage = 'blue' | 'amber' | 'coral';

/**
 * HydraHalo shower light, as in the presentation:
 * - the ring has 8 segments, each one = total time / 8
 * - ice blue until the amber window, amber until the target, then pulsing deep coral
 * - with borrowed time, blue lasts the whole target and the borrowed minutes are amber
 */
export function showerLight(elapsed: number, targetSeconds: number, bonusSeconds = 0) {
  const total = targetSeconds + bonusSeconds;
  const amberStart = bonusSeconds > 0 ? targetSeconds : Math.max(0, targetSeconds - amberWindowMinutes * 60);
  const stage: LightStage = elapsed >= total ? 'coral' : elapsed >= amberStart ? 'amber' : 'blue';
  const segmentSeconds = total / 8;
  const litSegments = Math.min(8, Math.ceil(elapsed / segmentSeconds));
  return { stage, color: stageColor[stage], total, amberStart, segmentSeconds, litSegments };
}

export const stageColor: Record<LightStage, string> = {
  blue: Colors.iceBlue,
  amber: Colors.amber,
  coral: Colors.coral,
};

/** 990 -> "16:30" */
export function formatMinSec(totalSeconds: number) {
  const s = Math.max(0, Math.round(totalSeconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}
