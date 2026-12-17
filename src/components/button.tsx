import { ActivityIndicator, Pressable, type ViewStyle } from 'react-native';

import { Colors, Fonts, Radius, Shadow, Spacing } from '@/constants/theme';

import { AppText } from './app-text';
import { Icon } from './icon';

type Variant = 'primary' | 'soft' | 'outline' | 'danger';

const styles: Record<Variant, { bg: string; fg: string; border?: string }> = {
  primary: { bg: Colors.primary, fg: Colors.white },
  soft: { bg: Colors.primarySoft, fg: Colors.white },
  outline: { bg: Colors.white, fg: Colors.text, border: Colors.border },
  danger: { bg: Colors.white, fg: Colors.coral, border: Colors.border },
};

export function Button({
  label,
  onPress,
  variant = 'primary',
  icon,
  disabled,
  loading,
  style,
}: {
  label: string;
  onPress?: () => void;
  variant?: Variant;
  icon?: string;
  disabled?: boolean;
  loading?: boolean;
  style?: ViewStyle;
}) {
  const s = styles[variant];
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      accessibilityRole="button"
      style={({ pressed }) => [
        {
          backgroundColor: s.bg,
          borderColor: s.border ?? s.bg,
          borderWidth: 1,
          borderRadius: Radius.pill,
          paddingVertical: 14,
          paddingHorizontal: Spacing.xl,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          gap: Spacing.sm,
          opacity: disabled ? 0.5 : pressed ? 0.8 : 1,
          ...Shadow,
        },
        style,
      ]}>
      {loading ? <ActivityIndicator color={s.fg} /> : icon ? <Icon name={icon} size={20} color={s.fg} /> : null}
      <AppText style={{ fontFamily: Fonts.semibold, fontSize: 15, color: s.fg }}>{label}</AppText>
    </Pressable>
  );
}
