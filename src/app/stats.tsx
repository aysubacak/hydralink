import { router } from 'expo-router';
import { View } from 'react-native';

import { AppText } from '@/components/app-text';
import { Card } from '@/components/card';
import { Icon } from '@/components/icon';
import { Screen } from '@/components/screen';
import { Colors, Fonts, Spacing } from '@/constants/theme';
import { showerHistory } from '@/data/mock';
import { useAppState } from '@/state/app-state';

/** Water Statistics: opened from the target, saved-water, duration and consumption cards. */
export default function StatsScreen() {
  const { stats, targetMinutes } = useAppState();
  const max = Math.max(...showerHistory.map((s) => s.minutes), targetMinutes);
  const chartHeight = 140;

  return (
    <Screen title="Water Statistics" onBack={() => router.back()}>
      <View style={{ flexDirection: 'row', gap: Spacing.md }}>
        <Stat icon="water" label="Saved" value={`${stats.litersSaved} L`} color={Colors.primary} />
        <Stat icon="cup-water" label="Consumed" value={`${stats.totalLitersConsumed} L`} />
      </View>
      <View style={{ flexDirection: 'row', gap: Spacing.md }}>
        <Stat icon="timer-sand" label="Average shower" value={`${stats.averageShowerMinutes} min`} color={Colors.coral} />
        <Stat icon="flag-checkered" label="Your target" value={`${targetMinutes} min`} />
      </View>

      <Card>
        <AppText variant="label" style={{ marginBottom: Spacing.md }}>
          Last 7 showers (minutes)
        </AppText>
        <View style={{ height: chartHeight + 40, flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between' }}>
          <View
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              bottom: 20 + (targetMinutes / max) * chartHeight,
              borderTopWidth: 1,
              borderStyle: 'dashed',
              borderColor: Colors.coral,
            }}
          />
          {showerHistory.map((s) => (
            <View key={s.id} style={{ alignItems: 'center', gap: 4, flex: 1 }}>
              <AppText variant="caption">{s.minutes}</AppText>
              <View
                style={{
                  width: 24,
                  height: (s.minutes / max) * chartHeight,
                  borderTopLeftRadius: 12,
                  borderTopRightRadius: 12,
                  backgroundColor: barColor(s.minutes, targetMinutes),
                }}
              />
              <AppText variant="caption">{s.day}</AppText>
            </View>
          ))}
        </View>
        <AppText variant="caption" style={{ marginTop: Spacing.sm }}>
          Dashed line: your target. Blue bars are inside the target, amber is just over it, coral is well over.
        </AppText>
      </Card>

      <Card style={{ flexDirection: 'row', gap: Spacing.md, alignItems: 'center' }}>
        <Icon name="lightbulb-on-outline" size={26} color={Colors.amber} />
        <AppText style={{ flex: 1 }}>
          Finishing 2 minutes earlier saves about 18 liters per shower. That is almost one water carboy.
        </AppText>
      </Card>
    </Screen>
  );
}

function Stat({ icon, label, value, color }: { icon: string; label: string; value: string; color?: string }) {
  return (
    <Card style={{ flex: 1, gap: 4 }}>
      <Icon name={icon} size={22} color={color ?? Colors.textSecondary} />
      <AppText variant="caption">{label}</AppText>
      <AppText style={{ fontFamily: Fonts.bold, fontSize: 22, color: color ?? Colors.text }}>{value}</AppText>
    </Card>
  );
}

/** Blue inside the target, amber up to 10% over, coral beyond that. */
function barColor(minutes: number, target: number) {
  if (minutes <= target) return Colors.iceBlue;
  if (minutes <= target * 1.1) return Colors.amber;
  return Colors.coral;
}
