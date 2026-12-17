import { router } from 'expo-router';
import { View } from 'react-native';

import { AppText } from '@/components/app-text';
import { Card } from '@/components/card';
import { Icon } from '@/components/icon';
import { Screen } from '@/components/screen';
import { Colors, Spacing } from '@/constants/theme';
import { notifications } from '@/data/mock';

export default function NotificationsScreen() {
  return (
    <Screen title="Notifications" onBack={() => router.back()}>
      {notifications.map((n) => (
        <Card key={n.id} style={{ flexDirection: 'row', gap: Spacing.md, alignItems: 'flex-start' }}>
          <View
            style={{
              width: 42,
              height: 42,
              borderRadius: 21,
              backgroundColor: n.color,
              alignItems: 'center',
              justifyContent: 'center',
            }}>
            <Icon name={n.icon} size={22} color={Colors.white} />
          </View>
          <View style={{ flex: 1, gap: 2 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
              <AppText variant="subheading" style={{ fontSize: 15, flex: 1 }}>
                {n.title}
              </AppText>
              {n.unread ? <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: Colors.coral }} /> : null}
            </View>
            <AppText variant="label">{n.body}</AppText>
            <AppText variant="caption" color={Colors.textMuted}>
              {n.time}
            </AppText>
          </View>
        </Card>
      ))}
    </Screen>
  );
}
