import { View } from 'react-native';

import { Colors, Radius } from '@/constants/theme';

export function ProgressBar({ value, color = Colors.primary, height = 8 }: { value: number; color?: string; height?: number }) {
  return (
    <View style={{ height, borderRadius: Radius.pill, backgroundColor: Colors.border, overflow: 'hidden' }}>
      <View style={{ width: `${Math.min(1, Math.max(0, value)) * 100}%`, height, backgroundColor: color, borderRadius: Radius.pill }} />
    </View>
  );
}
