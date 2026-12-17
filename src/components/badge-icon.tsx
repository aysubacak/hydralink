import { Image, View } from 'react-native';

import { Colors } from '@/constants/theme';
import { Images } from '@/constants/images';
import type { Badge } from '@/data/mock';

import { Icon } from './icon';

/** Badge artwork from the design. Badges that are not earned yet are faded with a lock. */
export function BadgeIcon({ badge, size = 56 }: { badge: Badge; size?: number }) {
  const source = Images.badges[badge.id];
  return (
    <View style={{ width: size * 1.3, height: size, alignItems: 'center', justifyContent: 'center' }}>
      {source ? (
        <Image
          source={source}
          style={{ width: size * 1.3, height: size, opacity: badge.earned ? 1 : 0.3 }}
          resizeMode="contain"
        />
      ) : (
        <Icon name={badge.icon} size={size * 0.7} color={Colors.primary} />
      )}
      {!badge.earned ? (
        <View
          style={{
            position: 'absolute',
            width: size * 0.42,
            height: size * 0.42,
            borderRadius: size,
            backgroundColor: Colors.textSecondary,
            alignItems: 'center',
            justifyContent: 'center',
          }}>
          <Icon name="lock" size={size * 0.24} color={Colors.white} />
        </View>
      ) : null}
    </View>
  );
}
