import { router } from 'expo-router';
import { View } from 'react-native';

import { AppText } from '@/components/app-text';
import { Card } from '@/components/card';
import { Icon } from '@/components/icon';
import { Screen } from '@/components/screen';
import { Colors, Fonts, Spacing } from '@/constants/theme';
import { faucetLight, faucetUsage, firstShowerReferenceMinutes, showerHistory, targetStepSeconds } from '@/data/mock';
import { formatMinSec } from '@/lib/light';
import { useAppState } from '@/state/app-state';

/** Water Statistics: opened from the target, saved-water, duration and consumption cards. */
export default function StatsScreen() {
  const { stats, targetSeconds, lastShower } = useAppState();
  const targetMinutes = (targetSeconds ?? firstShowerReferenceMinutes * 60) / 60;
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const faucetMax = Math.max(...faucetUsage.bathroom.week.map((v, i) => v + faucetUsage.kitchen.week[i]));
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
        <Stat
          icon="flag-checkered"
          label="Your target"
          value={targetSeconds === undefined ? 'Not set' : `${formatMinSec(targetSeconds)} min`}
        />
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

      <Card style={{ gap: Spacing.sm }}>
        <AppText variant="label">How your target changes</AppText>
        <Rule n="1" text="Your first shower records your baseline." />
        <Rule n="2" text={`Next target = baseline - ${targetStepSeconds} sec.`} />
        <Rule n="3" text={`Shower inside the target: it drops another ${targetStepSeconds} sec.`} />
        <Rule n="4" text="Shower over the target: the same target is repeated." />
        {lastShower ? (
          <AppText variant="caption" color={Colors.primaryDark}>
            Last shower {formatMinSec(lastShower.seconds)} →{' '}
            {lastShower.targetChange === 'baseline'
              ? 'baseline recorded'
              : lastShower.targetChange === 'lowered'
                ? `target lowered to ${formatMinSec(lastShower.nextTargetSeconds)}`
                : 'target kept the same'}
          </AppText>
        ) : null}
      </Card>

      <Card>
        <AppText variant="label" style={{ marginBottom: Spacing.sm }}>
          Faucet use this week (liters)
        </AppText>
        <View style={{ flexDirection: 'row', gap: Spacing.lg, marginBottom: Spacing.md }}>
          {(['bathroom', 'kitchen'] as const).map((k) => (
            <View key={k} style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
              <View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: k === 'bathroom' ? Colors.primarySoft : Colors.primaryDark }} />
              <AppText variant="caption">
                {faucetUsage[k].label}: {faucetUsage[k].week.reduce((a, b) => a + b, 0)} L
              </AppText>
            </View>
          ))}
        </View>
        <View style={{ height: 110, flexDirection: 'row', alignItems: 'flex-end' }}>
          {days.map((d, i) => {
            const bath = faucetUsage.bathroom.week[i];
            const kitchen = faucetUsage.kitchen.week[i];
            return (
              <View key={d} style={{ flex: 1, alignItems: 'center', gap: 4 }}>
                <AppText variant="caption">{bath + kitchen}</AppText>
                <View style={{ width: 22, borderTopLeftRadius: 11, borderTopRightRadius: 11, overflow: 'hidden' }}>
                  <View style={{ height: (kitchen / faucetMax) * 70, backgroundColor: Colors.primaryDark }} />
                  <View style={{ height: (bath / faucetMax) * 70, backgroundColor: Colors.primarySoft }} />
                </View>
                <AppText variant="caption">{d}</AppText>
              </View>
            );
          })}
        </View>
        <AppText variant="caption" style={{ marginTop: Spacing.sm }}>
          Sinks turn amber after {faucetLight.bathroom.amberAt} sec and coral after {faucetLight.bathroom.coralAt / 60} min. The
          kitchen faucet turns amber after {faucetLight.kitchen.amberAt / 60} min and coral after {faucetLight.kitchen.coralAt / 60} min.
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

function Rule({ n, text }: { n: string; text: string }) {
  return (
    <View style={{ flexDirection: 'row', gap: Spacing.sm, alignItems: 'flex-start' }}>
      <View style={{ width: 20, height: 20, borderRadius: 10, backgroundColor: Colors.primary, alignItems: 'center', justifyContent: 'center' }}>
        <AppText style={{ fontFamily: Fonts.bold, fontSize: 11, color: Colors.white }}>{n}</AppText>
      </View>
      <AppText style={{ flex: 1, fontSize: 14 }}>{text}</AppText>
    </View>
  );
}
