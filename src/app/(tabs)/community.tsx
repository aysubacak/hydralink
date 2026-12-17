import { View } from 'react-native';

import { AppText } from '@/components/app-text';
import { Card } from '@/components/card';
import { Icon } from '@/components/icon';
import { LeagueChart } from '@/components/league-chart';
import { Screen } from '@/components/screen';
import { Colors, Spacing } from '@/constants/theme';
import { floorLeague, individualLeague } from '@/data/mock';
import { useAppState } from '@/state/app-state';

export default function CommunityScreen() {
  const { user } = useAppState();
  const myFloor = floorLeague.find((f) => f.label.startsWith(user.floor));
  const ranking = [...individualLeague].sort((a, b) => b.score - a.score);

  return (
    <Screen title="Community">
      <Card>
        <AppText variant="label">Floors League</AppText>
        <LeagueChart entries={floorLeague} highlight={myFloor?.id} />
      </Card>

      <Card>
        <AppText variant="label">Individual League</AppText>
        <LeagueChart entries={individualLeague} withHeads highlight="u2" />
      </Card>

      <Card style={{ gap: Spacing.sm }}>
        <AppText variant="label">This month's top savers</AppText>
        {ranking.map((r, i) => (
          <View key={r.id} style={{ flexDirection: 'row', alignItems: 'center', gap: Spacing.md }}>
            <AppText variant="subheading" style={{ width: 20 }}>
              {i + 1}
            </AppText>
            <View style={{ width: 12, height: 12, borderRadius: 6, backgroundColor: r.color }} />
            <AppText style={{ flex: 1 }}>{r.label}</AppText>
            <AppText variant="label">{r.score} L saved</AppText>
          </View>
        ))}
        <View style={{ flexDirection: 'row', gap: Spacing.sm, alignItems: 'center', marginTop: Spacing.sm }}>
          <Icon name="ticket-confirmation-outline" size={20} color={Colors.primary} />
          <AppText variant="caption" style={{ flex: 1 }}>
            The top 3 students of each floor receive a zero-waste bathroom kit at the end of the month.
          </AppText>
        </View>
      </Card>
    </Screen>
  );
}
