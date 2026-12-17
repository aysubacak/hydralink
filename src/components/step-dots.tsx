import { View } from 'react-native';

import { Colors } from '@/constants/theme';

export function StepDots({
  count,
  active,
  color = Colors.primary,
  inactiveColor = Colors.primarySoft,
}: {
  count: number;
  active: number;
  color?: string;
  inactiveColor?: string;
}) {
  return (
    <View style={{ flexDirection: 'row', gap: 6, justifyContent: 'center' }}>
      {Array.from({ length: count }, (_, i) => (
        <View
          key={i}
          style={{
            width: i === active ? 22 : 8,
            height: 8,
            borderRadius: 4,
            backgroundColor: i === active ? color : inactiveColor,
          }}
        />
      ))}
    </View>
  );
}
