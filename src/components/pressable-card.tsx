import { Pressable, type StyleProp, type ViewStyle } from 'react-native';

import { Colors, Radius, Shadow, Spacing } from '@/constants/theme';

/** A card that can be tapped. It darkens slightly while pressed so it feels like a button. */
export function PressableCard({
  onPress,
  style,
  children,
  accessibilityLabel,
}: {
  onPress: () => void;
  style?: StyleProp<ViewStyle>;
  children: React.ReactNode;
  accessibilityLabel?: string;
}) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      style={({ pressed }) => [
        {
          backgroundColor: pressed ? Colors.primaryTint : Colors.surface,
          borderRadius: Radius.md,
          padding: Spacing.lg,
          transform: [{ scale: pressed ? 0.98 : 1 }],
          ...Shadow,
        },
        style,
      ]}>
      {children}
    </Pressable>
  );
}
