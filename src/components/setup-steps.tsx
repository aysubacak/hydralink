import { View } from 'react-native';

import { Colors, Spacing } from '@/constants/theme';

import { AppText } from './app-text';

const steps = ['Profile', 'Pair device', 'Assign'];

/** Progress indicator for the 3-step device setup flow. */
export function SetupSteps({ active }: { active: number }) {
  return (
    <View style={{ flexDirection: 'row', gap: Spacing.sm }}>
      {steps.map((s, i) => (
        <View key={s} style={{ flex: 1, gap: 4 }}>
          <View style={{ height: 5, borderRadius: 3, backgroundColor: i <= active ? Colors.primary : Colors.border }} />
          <AppText variant="caption" color={i === active ? Colors.text : Colors.textSecondary}>
            {i + 1}. {s}
          </AppText>
        </View>
      ))}
    </View>
  );
}
