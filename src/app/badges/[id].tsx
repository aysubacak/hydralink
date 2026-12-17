import { router, useLocalSearchParams } from 'expo-router';
import { View } from 'react-native';

import { AppText } from '@/components/app-text';
import { BadgeIcon } from '@/components/badge-icon';
import { Card } from '@/components/card';
import { Icon } from '@/components/icon';
import { ProgressBar } from '@/components/progress-bar';
import { Screen } from '@/components/screen';
import { Colors, Spacing } from '@/constants/theme';
import { useAppState } from '@/state/app-state';

export default function BadgeDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { badges } = useAppState();
  const badge = badges.find((b) => b.id === id);

  if (!badge) {
    return (
      <Screen onBack={() => router.back()}>
        <AppText>Badge not found.</AppText>
      </Screen>
    );
  }

  return (
    <Screen onBack={() => router.back()}>
      <Card style={{ alignItems: 'center', gap: Spacing.md, paddingVertical: Spacing.xl }}>
        <BadgeIcon badge={badge} size={120} />
        <AppText variant="heading" center>
          {badge.name}
        </AppText>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            gap: 6,
            backgroundColor: badge.earned ? Colors.primaryTint : Colors.background,
            paddingHorizontal: Spacing.md,
            paddingVertical: 6,
            borderRadius: 999,
          }}>
          <Icon name={badge.earned ? 'check-circle' : 'progress-clock'} size={16} color={badge.earned ? Colors.primary : Colors.textSecondary} />
          <AppText variant="label" color={badge.earned ? Colors.primaryDark : Colors.textSecondary}>
            {badge.earned ? 'Earned' : 'In progress'}
          </AppText>
        </View>
        <AppText center color={Colors.textSecondary}>
          {badge.description}
        </AppText>
      </Card>

      <Card style={{ gap: Spacing.sm }}>
        <AppText variant="label">How to earn</AppText>
        <AppText>{badge.howToEarn}</AppText>
        <View style={{ marginTop: Spacing.sm, gap: 6 }}>
          <ProgressBar value={badge.progress} />
          <AppText variant="caption">{Math.round(badge.progress * 100)}% complete</AppText>
        </View>
      </Card>
    </Screen>
  );
}
