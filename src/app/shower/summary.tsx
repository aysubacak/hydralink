import { router } from 'expo-router';
import { View } from 'react-native';

import { AppText } from '@/components/app-text';
import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { Drop } from '@/components/drop';
import { Screen } from '@/components/screen';
import { Colors, Fonts, Spacing, usageColor } from '@/constants/theme';
import { useAppState } from '@/state/app-state';

function format(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m} min ${String(s).padStart(2, '0')} sec`;
}

export default function ShowerSummaryScreen() {
  const { lastShower, stats } = useAppState();

  if (!lastShower) {
    return (
      <Screen onBack={() => router.replace('/')}>
        <AppText>No shower recorded yet.</AppText>
      </Screen>
    );
  }

  const color = usageColor(lastShower.seconds / lastShower.targetSeconds);

  return (
    <Screen>
      <Card style={{ alignItems: 'center', gap: Spacing.sm, paddingVertical: Spacing.xl }}>
        <Drop state={lastShower.earnedDrop ? 'saved' : 'over'} size={80} />
        <AppText variant="heading" center>
          {lastShower.earnedDrop ? 'Great job! You earned a blue drop.' : 'You went over your target this time.'}
        </AppText>
        <AppText variant="label" center>
          {lastShower.earnedDrop
            ? 'Your floor thanks you. Keep the streak going!'
            : 'Try the Borrow Time pool next time instead of going over.'}
        </AppText>
      </Card>

      <View style={{ flexDirection: 'row', gap: Spacing.md }}>
        <Stat label="Duration" value={format(lastShower.seconds)} color={color} />
        <Stat label="Target" value={format(lastShower.targetSeconds)} />
      </View>
      <View style={{ flexDirection: 'row', gap: Spacing.md }}>
        <Stat label="Water used" value={`${lastShower.litersUsed} L`} />
        <Stat label="Water saved" value={`${lastShower.litersSaved} L`} color={Colors.primary} />
      </View>

      <Card style={{ flexDirection: 'row', alignItems: 'center', gap: Spacing.md }}>
        <AppText style={{ flex: 1 }}>Total saved this month</AppText>
        <AppText style={{ fontFamily: Fonts.bold, fontSize: 18, color: Colors.primary }}>{stats.litersSaved} L</AppText>
      </Card>

      <Button label="Back to Home" icon="home-outline" onPress={() => router.dismissTo('/')} />
      <Button label="See my floor" icon="account-group-outline" variant="outline" onPress={() => router.dismissTo('/community')} />
    </Screen>
  );
}

function Stat({ label, value, color }: { label: string; value: string; color?: string }) {
  return (
    <Card style={{ flex: 1, alignItems: 'center', gap: 4 }}>
      <AppText variant="caption">{label}</AppText>
      <AppText style={{ fontFamily: Fonts.semibold, fontSize: 17, color: color ?? Colors.text }} center>
        {value}
      </AppText>
    </Card>
  );
}
