import { View } from 'react-native';

import { Colors, Fonts, Shadow } from '@/constants/theme';

import { AppText } from './app-text';

/**
 * White profile-photo circle from the design. Shows initials until a photo is added.
 * To use a real photo, swap the initials for an <Image> here.
 */
export function Avatar({ name, size = 120 }: { name: string; size?: number }) {
  const initials = name
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        backgroundColor: Colors.white,
        alignItems: 'center',
        justifyContent: 'center',
        ...Shadow,
      }}>
      <AppText style={{ fontFamily: Fonts.semibold, fontSize: size * 0.32, color: Colors.primary }}>{initials}</AppText>
    </View>
  );
}
