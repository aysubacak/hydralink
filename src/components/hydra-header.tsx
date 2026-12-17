import { Pressable, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Colors, Fonts, Spacing } from '@/constants/theme';

import { AppText } from './app-text';
import { Icon } from './icon';

/** The rounded blue "HydraLink" bar at the top of every main screen. */
export function HydraHeader({
  onBack,
  right,
}: {
  onBack?: () => void;
  right?: React.ReactNode;
}) {
  const insets = useSafeAreaInsets();
  return (
    <View
      style={{
        backgroundColor: Colors.primary,
        paddingTop: insets.top + Spacing.md,
        paddingBottom: Spacing.md,
        paddingHorizontal: Spacing.lg,
        borderBottomLeftRadius: 18,
        borderBottomRightRadius: 18,
        flexDirection: 'row',
        alignItems: 'center',
        gap: Spacing.sm,
      }}>
      {onBack ? (
        <Pressable onPress={onBack} hitSlop={12} accessibilityLabel="Go back">
          <Icon name="chevron-left" size={30} color={Colors.white} />
        </Pressable>
      ) : null}
      <Icon name="water" size={34} color={Colors.white} />
      <AppText style={{ fontFamily: Fonts.bold, fontSize: 26, color: Colors.white, flex: 1 }}>
        HydraLink
      </AppText>
      {right}
    </View>
  );
}
