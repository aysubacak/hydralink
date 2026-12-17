import { Image, Pressable, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Images } from '@/constants/images';
import { Colors, Fonts, Shadow, Spacing } from '@/constants/theme';

import { AppText } from './app-text';
import { Icon } from './icon';

/** The rounded blue "HydraLink" bar at the top of every main screen (from the design). */
export function HydraHeader({
  onBack,
  right,
}: {
  onBack?: () => void;
  right?: React.ReactNode;
}) {
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  // Shrink the title on narrow phones or when a back button / bell takes space, so it never wraps or clips.
  const extras = (onBack ? 1 : 0) + (right ? 1 : 0);
  const titleSize = Math.max(24, Math.min(36, Math.min(width, 430) / 11 - extras * 3));
  return (
    <View
      style={{
        backgroundColor: Colors.primary,
        paddingTop: insets.top + Spacing.sm,
        paddingBottom: Spacing.md,
        paddingHorizontal: Spacing.lg,
        borderBottomLeftRadius: 22,
        borderBottomRightRadius: 22,
        flexDirection: 'row',
        alignItems: 'center',
        gap: Spacing.md,
        zIndex: 1,
        ...Shadow,
      }}>
      {onBack ? (
        <Pressable onPress={onBack} hitSlop={12} accessibilityLabel="Go back">
          <Icon name="chevron-left" size={30} color={Colors.white} />
        </Pressable>
      ) : null}
      <Image source={Images.dropWhite} style={{ width: titleSize, height: titleSize * 1.43 }} resizeMode="contain" />
      <AppText
        numberOfLines={1}
        adjustsFontSizeToFit
        minimumFontScale={0.6}
        style={{
          fontFamily: Fonts.semibold,
          fontSize: titleSize,
          lineHeight: titleSize * 1.35,
          paddingBottom: 2,
          color: Colors.headerTitle,
          flex: 1,
          textAlign: 'center',
          letterSpacing: 1,
          textShadowColor: 'rgba(40,60,100,0.35)',
          textShadowOffset: { width: 0, height: 3 },
          textShadowRadius: 4,
        }}>
        HydraLink
      </AppText>
      {right}
    </View>
  );
}
