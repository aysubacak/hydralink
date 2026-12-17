import { Pressable, View } from 'react-native';

import { Colors, Fonts, Spacing } from '@/constants/theme';
import { useAppState } from '@/state/app-state';

import { AppText } from './app-text';
import { Avatar } from './avatar';
import { Icon } from './icon';

export function ProfileHeader({ onSettings }: { onSettings?: () => void }) {
  const { user } = useAppState();
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: Spacing.lg }}>
      <Avatar name={`${user.firstName} ${user.lastName}`} size={120} />
      <View style={{ flex: 1 }}>
        <AppText variant="subheading" style={{ fontSize: 22, fontFamily: Fonts.bold, color: Colors.textSecondary }}>
          {user.firstName} {user.lastName}
        </AppText>
        <AppText variant="label" style={{ fontSize: 15 }}>
          Floor {user.floor} - Room {user.room}
        </AppText>
      </View>
      {onSettings ? (
        <Pressable onPress={onSettings} hitSlop={10} accessibilityLabel="Settings">
          <Icon name="cog-outline" size={40} color={Colors.textSecondary} />
        </Pressable>
      ) : null}
    </View>
  );
}
