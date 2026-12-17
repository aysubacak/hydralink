import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { Pressable, View } from 'react-native';

import { AppText } from '@/components/app-text';
import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { Icon } from '@/components/icon';
import { Screen } from '@/components/screen';
import { SegmentRing } from '@/components/segment-ring';
import { Colors, Fonts, Radius, Spacing } from '@/constants/theme';
import { litersPerMinute, type ShowerArea } from '@/data/mock';
import { showerLight, type LightStage } from '@/lib/light';
import { useAppState } from '@/state/app-state';

const stageText: Record<LightStage, string> = {
  blue: 'Calm, aware use',
  amber: 'Approaching your limit',
  coral: 'Over target - time to finish',
};

function format(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

export default function ActiveShowerScreen() {
  const params = useLocalSearchParams<{ area?: string; cabin?: string }>();
  const area = (params.area === 'common' ? 'common' : 'private') as ShowerArea;
  const cabin = params.cabin ? Number(params.cabin) : undefined;
  const { targetSeconds: personalTarget, referenceSeconds, bonusSeconds, completeShower } = useAppState();
  const isBaseline = personalTarget === undefined;

  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(true);
  const [speed, setSpeed] = useState(1);
  const timer = useRef<ReturnType<typeof setInterval>>(undefined);

  useEffect(() => {
    if (!running) return;
    timer.current = setInterval(() => setSeconds((s) => s + speed), 1000);
    return () => clearInterval(timer.current);
  }, [running, speed]);

  const light = showerLight(seconds, personalTarget ?? referenceSeconds, bonusSeconds);
  const targetSeconds = light.total;
  const color = light.color;
  const remaining = targetSeconds - seconds;
  const liters = Math.round((seconds / 60) * litersPerMinute);

  const finish = () => {
    clearInterval(timer.current);
    completeShower(seconds, area, cabin);
    router.replace('/shower/summary');
  };

  return (
    <Screen onBack={() => router.back()}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: Spacing.sm }}>
        <Icon name="shower-head" size={22} color={Colors.textSecondary} />
        <AppText variant="label">
          {area === 'common' ? `Common Shower Area · Cabin ${cabin ?? '-'}` : 'Private Shower Area'}
        </AppText>
      </View>

      <Card style={{ alignItems: 'center', gap: Spacing.md }}>
        {isBaseline ? (
          <AppText variant="caption" center color={Colors.primaryDark}>
            First shower: HydraLink records your baseline. Your personal target starts from it.
          </AppText>
        ) : null}
        <SegmentRing lit={light.litSegments} color={color} pulse={light.stage === 'coral'}>
          <AppText style={{ fontFamily: Fonts.bold, fontSize: 40, lineHeight: 50, color: Colors.text }}>{format(seconds)}</AppText>
          <AppText variant="label">
            {remaining >= 0 ? `${format(remaining)} left` : `${format(-remaining)} over`}
          </AppText>
        </SegmentRing>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: Spacing.sm }}>
          <View style={{ width: 14, height: 14, borderRadius: 7, backgroundColor: color }} />
          <AppText variant="subheading">{stageText[light.stage]}</AppText>
        </View>
        <AppText variant="caption" center>
          Each segment is {format(Math.round(light.segmentSeconds))} ({format(targetSeconds)} / 8). Amber starts at{' '}
          {format(light.amberStart)}. Your HydraHalo device shows the same light, so you never need to check your phone.
        </AppText>
      </Card>

      <View style={{ flexDirection: 'row', gap: Spacing.md }}>
        <Card style={{ flex: 1, alignItems: 'center' }}>
          <AppText variant="caption">Water used</AppText>
          <AppText variant="number">{liters} L</AppText>
        </Card>
        <Card style={{ flex: 1, alignItems: 'center' }}>
          <AppText variant="caption">{isBaseline ? "Reference" : "Target"}</AppText>
          <AppText variant="number">{format(targetSeconds)}</AppText>
        </Card>
      </View>

      <Button
        label={running ? 'Pause' : 'Resume'}
        icon={running ? 'pause' : 'play'}
        variant="outline"
        onPress={() => setRunning((r) => !r)}
      />
      <Button label="Finish shower" icon="check" onPress={finish} />

      <Pressable
        onPress={() => setSpeed((s) => (s === 1 ? 30 : 1))}
        style={{
          alignSelf: 'center',
          paddingHorizontal: Spacing.md,
          paddingVertical: 6,
          borderRadius: Radius.pill,
          backgroundColor: speed > 1 ? Colors.primaryTint : 'transparent',
        }}>
        <AppText variant="caption">Demo speed: {speed}x (tap to change)</AppText>
      </Pressable>
    </Screen>
  );
}
