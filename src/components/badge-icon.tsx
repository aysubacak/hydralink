import { View } from 'react-native';

import { Colors } from '@/constants/theme';
import type { Badge } from '@/data/mock';

import { Icon } from './icon';

export function BadgeIcon({ badge, size = 56 }: { badge: Badge; size?: number }) {
  const [outer, inner] = badge.colors;
  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        backgroundColor: badge.earned ? outer : Colors.border,
        alignItems: 'center',
        justifyContent: 'center',
        opacity: badge.earned ? 1 : 0.55,
      }}>
      <View
        style={{
          width: size * 0.72,
          height: size * 0.72,
          borderRadius: size,
          backgroundColor: badge.earned ? inner : Colors.textMuted,
          alignItems: 'center',
          justifyContent: 'center',
        }}>
        <Icon name={badge.earned ? badge.icon : 'lock'} size={size * 0.42} color={Colors.white} />
      </View>
    </View>
  );
}
