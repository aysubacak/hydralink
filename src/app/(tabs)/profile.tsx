import { router } from 'expo-router';
import { Image, Pressable, View } from 'react-native';

import { AppText } from '@/components/app-text';
import { BadgeIcon } from '@/components/badge-icon';
import { Card } from '@/components/card';
import { PressableCard } from '@/components/pressable-card';
import { Icon } from '@/components/icon';
import { MonthlyCalendar } from '@/components/monthly-calendar';
import { ProfileHeader } from '@/components/profile-header';
import { Screen } from '@/components/screen';
import { Images } from '@/constants/images';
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
            <AppText variant="label" style={{ fontSize: 18 }}>
              My Badges
            </AppText>
            <Icon name="arrow-right" size={20} color={Colors.textSecondary} />
            <AppText variant="caption" style={{ marginLeft: 'auto' }}>
              {earned.length}/{badges.length}
            </AppText>
          </View>
          <View style={{ flexDirection: 'row', justifyContent: 'space-around' }}>
            {earned.slice(0, 3).map((b) => (
              <BadgeIcon key={b.id} badge={b} size={64} />
            ))}
          </View>
        </Card>
      </Pressable>

      <View style={{ flexDirection: 'row', gap: Spacing.md }}>
        <PressableCard onPress={() => router.push('/stats')} accessibilityLabel="Average shower duration" style={{ flex: 1, alignItems: 'center', height: 138, overflow: 'hidden' }}>
          <AppText variant="label" center style={{ fontSize: 14 }}>
            Average Shower{'\n'}Duration
          </AppText>
          <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', width: '100%' }}>
            <Image
              source={Images.hourglass}
              style={{ position: 'absolute', bottom: -30, width: 70, height: 100, opacity: 0.35 }}
              resizeMode="contain"
            />
            <AppText style={{ fontFamily: Fonts.bold, fontSize: 30, color: Colors.text }}>
              {stats.averageShowerMinutes} min
            </AppText>
          </View>
        </PressableCard>
        <PressableCard onPress={() => router.push('/stats')} accessibilityLabel="Total water consumed" style={{ flex: 1, alignItems: 'center', height: 138, overflow: 'hidden' }}>
          <Image
            source={Images.waterSurface}
            style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 113, width: '130%' }}
            resizeMode="cover"
          />
          <AppText variant="label" center style={{ fontSize: 14 }}>
            Total Amount of{'\n'}Water Consumed
          </AppText>
          <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
            <AppText style={{ fontFamily: Fonts.bold, fontSize: 30, color: Colors.text }}>
              {stats.totalLitersConsumed} L
            </AppText>
          </View>
        </PressableCard>
      </View>

      <MonthlyCalendar />
    </Screen>
  );
}
