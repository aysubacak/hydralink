import { View } from 'react-native';

import { Colors, Fonts } from '@/constants/theme';

import { AppText } from './app-text';

export function Avatar({ name, size = 80 }: { name: string; size?: number }) {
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
        backgroundColor: Colors.primarySoft,
        borderWidth: 3,
        borderColor: Colors.white,
        alignItems: 'center',
        justifyContent: 'center',
      }}>
      <AppText style={{ fontFamily: Fonts.bold, fontSize: size * 0.36, color: Colors.white }}>{initials}</AppText>
    </View>
  );
}
