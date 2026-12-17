import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Pressable, View } from 'react-native';

import { AppText } from '@/components/app-text';
import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { Icon } from '@/components/icon';
import { Screen } from '@/components/screen';
import { SetupSteps } from '@/components/setup-steps';
import { Colors, Spacing } from '@/constants/theme';
import { deviceMeta, nearbyDevices } from '@/data/mock';

/**
 * Bluetooth pairing (simulated). A real build would scan with a BLE library;
 * here the nearby devices come from mock data after a short delay.
 */
export default function PairDeviceScreen() {
  const [scanning, setScanning] = useState(true);
  const [selected, setSelected] = useState<string>();

  useEffect(() => {
    if (!scanning) return;
    const t = setTimeout(() => setScanning(false), 1500);
    return () => clearTimeout(t);
  }, [scanning]);

  return (
    <Screen title="Pair your shower" onBack={() => router.back()}>
      <SetupSteps active={1} />
      <Card style={{ alignItems: 'center', gap: Spacing.md, paddingVertical: Spacing.xl }}>
        <View
          style={{
            width: 110,
            height: 110,
            borderRadius: 55,
            backgroundColor: Colors.primaryTint,
            alignItems: 'center',
            justifyContent: 'center',
          }}>
          <Icon name="bluetooth" size={56} color={Colors.primary} />
        </View>
        <AppText center>
          {scanning
            ? 'Looking for HydraHalo shower attachments nearby…'
            : 'Hold your phone close to your shower attachment and choose it from the list. Faucets on your floor connect automatically.'}
        </AppText>
        {scanning ? <ActivityIndicator color={Colors.primary} /> : null}
      </Card>

      {!scanning
        ? nearbyDevices.map((d) => {
            const active = selected === d.id;
            return (
              <Pressable key={d.id} onPress={() => setSelected(d.id)}>
                <Card
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: Spacing.md,
                    borderWidth: 2,
                    borderColor: active ? Colors.primary : 'transparent',
                  }}>
                  <Icon name={deviceMeta[d.type].icon} size={28} color={Colors.primaryDark} />
                  <View style={{ flex: 1 }}>
                    <AppText variant="subheading" style={{ fontSize: 15 }}>
                      {d.name}
                    </AppText>
                    <AppText variant="caption">{deviceMeta[d.type].label}</AppText>
                  </View>
                  <Icon name={`signal-cellular-${d.signal}`} size={20} color={Colors.textSecondary} />
                  {active ? <Icon name="check-circle" size={22} color={Colors.primary} /> : null}
                </Card>
              </Pressable>
            );
          })
        : null}

      <Button
        label="Pair shower"
        icon="bluetooth-connect"
        disabled={!selected}
        onPress={() => router.push({ pathname: '/setup/assign', params: { device: selected } })}
      />
      {!scanning ? <Button label="Scan again" variant="outline" onPress={() => setScanning(true)} /> : null}
    </Screen>
  );
}
