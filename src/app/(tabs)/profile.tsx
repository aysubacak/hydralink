import { router } from 'expo-router';
import { Pressable, View } from 'react-native';

import { AppText } from '@/components/app-text';
import { BadgeIcon } from '@/components/badge-icon';
import { Card } from '@/components/card';
import { Icon } from '@/components/icon';
import { MonthlyCalendar } from '@/components/monthly-calendar';
import { ProfileHeader } from '@/components/profile-header';
import { Screen } from '@/components/screen';
import { Colors, Fonts, Spacing } from '@/constants/theme';
import { useAppState } from '@/state/app-state';

export default function ProfileScreen() {
  const { badges, stats } = useAppState();
  const earned = badges.filter((b) => b.earned);

  return (
    <Screen>
      <ProfileHeader onSettings={() => router.push('/settings')} />

      <Pressable onPress={() => router.push('/badges')}>
        <Card>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: Spacing.md }}>
            <AppText variant="label">My Badges</AppText>
            <Icon name="arrow-right" size={16} color={Colors.textSecondary} />
            <AppText variant="caption" style={{ marginLeft: 'auto' }}>
              {earned.length}/{badges.length}
            </AppText>
          </View>
          <View style={{ flexDirection: 'row', justifyContent: 'space-around' }}>
            {earned.slice(0, 3).map((b) => (
              <BadgeIcon key={b.id} badge={b} />
            ))}
          </View>
        </Card>
      </Pressable>

      <View style={{ flexDirection: 'row', gap: Spacing.md }}>
        <Card style={{ flex: 1, alignItems: 'center' }}>
          <AppText variant="caption" center>
            Average Shower{'\n'}Duration
          </AppText>
          <View style={{ alignItems: 'center', justifyContent: 'center', height: 60, flexDirection: 'row', gap: 6 }}>
            <Icon name="timer-sand" size={22} color={Colors.coral} />
            <AppText style={{ fontFamily: Fonts.semibold, fontSize: 24, color: Colors.text }}>
              {stats.averageShowerMinutes} min
            </AppText>
          </View>
        </Card>
        <Card style={{ flex: 1, alignItems: 'center', backgroundColor: Colors.primaryTint }}>
          <AppText variant="caption" center>
            Total Amount of{'\n'}Water Consumed
          </AppText>
          <View style={{ alignItems: 'center', justifyContent: 'center', height: 60, flexDirection: 'row', gap: 6 }}>
            <Icon name="water-outline" size={22} color={Colors.primary} />
            <AppText style={{ fontFamily: Fonts.semibold, fontSize: 24, color: Colors.text }}>
              {stats.totalLitersConsumed} L
            </AppText>
          </View>
        </Card>
      </View>

      <MonthlyCalendar />
    </Screen>
  );
}
