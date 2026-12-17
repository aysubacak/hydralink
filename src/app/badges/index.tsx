import { router } from 'expo-router';
import { Pressable, View } from 'react-native';

import { AppText } from '@/components/app-text';
import { BadgeIcon } from '@/components/badge-icon';
import { Card } from '@/components/card';
import { ProfileHeader } from '@/components/profile-header';
import { Screen } from '@/components/screen';
import { Colors, Spacing } from '@/constants/theme';
import { useAppState } from '@/state/app-state';

export default function BadgesScreen() {
  const { badges, stats } = useAppState();
  return (
    <Screen onBack={() => router.back()}>
      <ProfileHeader />
      <Card>
        <AppText variant="label" style={{ marginBottom: Spacing.md }}>
          My Badges
        </AppText>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', rowGap: Spacing.lg }}>
          {badges.map((b) => (
            <Pressable
              key={b.id}
              onPress={() => router.push({ pathname: '/badges/[id]', params: { id: b.id } })}
              style={{ width: '33.33%', alignItems: 'center', gap: 6 }}>
              <BadgeIcon badge={b} size={64} />
              <AppText variant="caption" center style={{ paddingHorizontal: 4 }}>
                {b.name}
              </AppText>
            </Pressable>
          ))}
        </View>
      </Card>
      <Card style={{ flexDirection: 'row', alignItems: 'center', gap: Spacing.md }}>
        <AppText style={{ flex: 1 }}>Blue drops collected</AppText>
        <AppText variant="subheading" color={Colors.primary}>
          {stats.blueDrops}
        </AppText>
      </Card>
      <AppText variant="caption" center>
        Tap a badge to see how to earn it.
      </AppText>
    </Screen>
  );
}
