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
import { cabins, deviceMeta, floorFaucets, nearbyDevices } from '@/data/mock';
import { useAppState } from '@/state/app-state';

type Zone = 'private' | 'cabin';

const zones: { value: Zone; label: string; icon: string }[] = [
  { value: 'private', label: 'Private shower\n(my room)', icon: 'bed-outline' },
  { value: 'cabin', label: 'Common shower\ncabin', icon: 'shower-head' },
];

/**
 * Step 3: tell HydraLink where the paired shower is.
 * Faucets (bathroom sinks, kitchen) are not paired by hand: they connect
 * automatically to the floor you choose here.
 */
export default function AssignDeviceScreen() {
  const { device: deviceId } = useLocalSearchParams<{ device?: string }>();
  const { user, onboarded, addDevice, updateUser, finishOnboarding } = useAppState();
  const device = nearbyDevices.find((d) => d.id === deviceId) ?? nearbyDevices[0];
  const [floor, setFloor] = useState(user.floor);
  const [zone, setZone] = useState<Zone>(user.bathroomType === 'Private' ? 'private' : 'cabin');
  const [cabin, setCabin] = useState(1);

  const location =
    zone === 'private' ? `Floor ${floor} · Room ${user.room} · Private` : `Floor ${floor} · Common Area · Cabin ${cabin}`;

  const done = () => {
    const stamp = Date.now();
    addDevice({ id: `${device.id}-${stamp}`, name: device.name, type: device.type, location });
    floorFaucets.forEach((f) =>
      addDevice({ id: `${f.id}-${stamp}`, name: f.name, type: f.type, location: `Floor ${floor} · ${f.place} · Auto` }),
    );
    updateUser({ floor, bathroomType: zone === 'private' ? 'Private' : 'Common' });
    if (onboarded) {
      router.back();
    } else {
      finishOnboarding(true);
      router.dismissAll();
      router.replace('/');
    }
  };

  return (
    <Screen title={onboarded ? 'Change connected room' : 'Assign your shower'} onBack={() => router.back()}>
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

      <AppText variant="label">Which shower is it?</AppText>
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
            <AppText
              style={{
                fontFamily: Fonts.semibold,
                fontSize: 12,
                textAlign: 'center',
                color: zone === z.value ? Colors.white : Colors.text,
              }}>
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

      <Card style={{ gap: Spacing.sm }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: Spacing.sm }}>
          <Icon name="bluetooth-connect" size={20} color={Colors.primary} />
          <AppText variant="subheading" style={{ fontSize: 15, flex: 1 }}>
            Floor {floor} faucets connect automatically
          </AppText>
        </View>
        {floorFaucets.map((f) => (
          <View key={f.id} style={{ flexDirection: 'row', alignItems: 'center', gap: Spacing.md }}>
            <Icon name={deviceMeta[f.type].icon} size={22} color={Colors.primaryDark} />
            <AppText style={{ flex: 1 }}>{f.place}</AppText>
            <Icon name="check-circle" size={18} color={Colors.cabinGreen} />
          </View>
        ))}
        <AppText variant="caption">
          You don't need to pair sinks or the kitchen faucet. HydraLink links them to the floor you live on.
        </AppText>
      </Card>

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
