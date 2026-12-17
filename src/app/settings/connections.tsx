import { router } from 'expo-router';
import { View } from 'react-native';

import { AppText } from '@/components/app-text';
import { Card } from '@/components/card';
import { Icon } from '@/components/icon';
import { Screen } from '@/components/screen';
import { Colors, Spacing } from '@/constants/theme';
import { connectionHistory, deviceMeta } from '@/data/mock';
import { useAppState } from '@/state/app-state';

const statusColor = {
  connected: Colors.iceBlue,
  paired: Colors.cabinGreen,
  disconnected: Colors.coral,
} as const;

export default function ConnectionHistoryScreen() {
  const { pairedDevices } = useAppState();
  const events = [
    ...pairedDevices.map((d) => ({
      id: d.id,
      device: d.name,
      type: d.type,
      location: d.location,
      date: 'Just now',
      status: 'paired' as const,
    })),
    ...connectionHistory,
  ];

  return (
    <Screen title="Connection History" onBack={() => router.back()}>
      {events.map((e) => (
        <Card key={e.id} style={{ flexDirection: 'row', alignItems: 'center', gap: Spacing.md }}>
          <View
            style={{
              width: 46,
              height: 46,
              borderRadius: 23,
              backgroundColor: Colors.primaryTint,
              alignItems: 'center',
              justifyContent: 'center',
            }}>
            <Icon name={deviceMeta[e.type].icon} size={24} color={Colors.primaryDark} />
          </View>
          <View style={{ flex: 1, gap: 2 }}>
            <AppText variant="subheading" style={{ fontSize: 15 }}>
              {e.device}
            </AppText>
            <AppText variant="caption">{e.location}</AppText>
            <AppText variant="caption" color={Colors.textMuted}>
              {e.date}
            </AppText>
          </View>
          <View style={{ alignItems: 'center', gap: 2 }}>
            <View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: statusColor[e.status] }} />
            <AppText variant="caption">{e.status}</AppText>
          </View>
        </Card>
      ))}
    </Screen>
  );
}
