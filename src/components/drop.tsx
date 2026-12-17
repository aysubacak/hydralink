import { Colors } from '@/constants/theme';
import type { DropState } from '@/data/mock';

import { Icon } from './icon';

const dropColors: Record<DropState, string> = {
  saved: Colors.iceBlue,
  over: Colors.coral,
  empty: Colors.border,
};

export function Drop({ state, size = 40 }: { state: DropState; size?: number }) {
  return <Icon name="water" size={size} color={dropColors[state]} />;
}
