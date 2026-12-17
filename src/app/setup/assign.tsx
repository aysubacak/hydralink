import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, View } from 'react-native';

import { AppText } from '@/components/app-text';
import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { Icon } from '@/components/icon';
import { Screen } from '@/components/screen';
import { SetupSteps } from '@/components/setup-steps';
import { Colors, Fonts, Radius, Spacing } from '@/constants/theme';
import { cabins, deviceMeta, nearbyDevices } from '@/data/mock';
import { useAppState } from '@/state/app-state';

type Zone = 'room' | 'cabin' | 'kitchen';

const zones: { value: Zone; label: string; icon: string }[] = [
  { value: 'room', label: 'My room', icon: 'bed-outline' },
  { value: 'cabin', label: 'Shower cabin', icon: 'shower-head' },
  { value: 'kitchen', label: 'Shared kitchen', icon: 'silverware-fork-knife' },
];

export default function AssignDeviceScreen() {
  const { device: deviceId } = useLocalSearchParams<{ device?: string }>();
  const { user, onboarded, addDevice, finishOnboarding } = useAppState();
  const device = nearbyDevices.find((d) => d.id === deviceId) ?? nearbyDevices[0];
  const [floor, setFloor] = useState(user.floor);
  const [zone, setZone] = useState<Zone>(device.type === 'kitchen' ? 'kitchen' : device.type === 'shower' ? 'cabin' : 'room');
  const [cabin, setCabin] = useState(1);

  const location =
    zone === 'room'
      ? `Floor ${floor} · Room ${user.room}`
      : zone === 'cabin'
        ? `Floor ${floor} · Common Area · Cabin ${cabin}`
        : `Floor ${floor} · Shared Kitchen`;

  const done = () => {
    addDevice({ id: `${device.id}-${Date.now()}`, name: device.name, type: device.type, location });
    if (onboarded) {
      router.back();
    } else {
      finishOnboarding();
      router.dismissAll();
      router.replace('/');
    }
  };

  return (
    <Screen title={onboarded ? 'Change connected room' : 'Assign your device'} onBack={() => router.back()}>
      {!onboarded ? <SetupSteps active={2} /> : null}

      <Card style={{ flexDirection: 'row', alignItems: 'center', gap: Spacing.md }}>
        <Icon name={deviceMeta[device.type].icon} size={30} color={Colors.primaryDark} />
        <View style={{ flex: 1 }}>
          <AppText variant="subheading" style={{ fontSize: 15 }}>
            {device.name}
          </AppText>
          <AppText variant="caption">{deviceMeta[device.type].label}</AppText>
        </View>
        <Icon name="check-decagram" size={22} color={Colors.cabinGreen} />
      </Card>

      <AppText variant="label">Floor</AppText>
      <View style={{ flexDirection: 'row', gap: Spacing.sm }}>
        {['1', '2', '3'].map((f) => (
          <Chip key={f} label={`${f}. Floor`} active={floor === f} onPress={() => setFloor(f)} />
        ))}
      </View>

      <AppText variant="label">Where is it installed?</AppText>
      <View style={{ flexDirection: 'row', gap: Spacing.sm }}>
        {zones.map((z) => (
          <Pressable
            key={z.value}
            onPress={() => setZone(z.value)}
            style={{
              flex: 1,
              alignItems: 'center',
              gap: 6,
              paddingVertical: Spacing.lg,
              borderRadius: Radius.md,
              backgroundColor: zone === z.value ? Colors.primary : Colors.white,
            }}>
            <Icon name={z.icon} size={28} color={zone === z.value ? Colors.white : Colors.textSecondary} />
            <AppText style={{ fontFamily: Fonts.semibold, fontSize: 12, color: zone === z.value ? Colors.white : Colors.text }}>
              {z.label}
            </AppText>
          </Pressable>
        ))}
      </View>

      {zone === 'cabin' ? (
        <>
          <AppText variant="label">Cabin</AppText>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm }}>
            {cabins.map((c) => (
              <Chip key={c.id} label={c.label} active={cabin === c.id} onPress={() => setCabin(c.id)} green />
            ))}
          </View>
        </>
      ) : null}

      <Card style={{ flexDirection: 'row', alignItems: 'center', gap: Spacing.sm, backgroundColor: Colors.primaryTint }}>
        <Icon name="map-marker-outline" size={20} color={Colors.primaryDark} />
        <AppText style={{ flex: 1 }}>{location}</AppText>
      </Card>

      <Button label={onboarded ? 'Save' : 'Start tracking'} icon="check" onPress={done} />
    </Screen>
  );
}

function Chip({ label, active, onPress, green }: { label: string; active: boolean; onPress: () => void; green?: boolean }) {
  const activeColor = green ? Colors.cabinGreenDark : Colors.primary;
  return (
    <Pressable
      onPress={onPress}
      style={{
        paddingHorizontal: Spacing.lg,
        paddingVertical: 10,
        borderRadius: Radius.pill,
        backgroundColor: active ? activeColor : Colors.white,
      }}>
      <AppText style={{ fontFamily: Fonts.semibold, fontSize: 13, color: active ? Colors.white : Colors.text }}>{label}</AppText>
    </Pressable>
  );
}
