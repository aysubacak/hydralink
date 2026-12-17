import { View } from 'react-native';

import { Colors, Spacing } from '@/constants/theme';
import type { LeagueEntry } from '@/data/mock';

import { AppText } from './app-text';

/** Rounded "arch" bars from the poster's Floor & Individual League. */
export function LeagueChart({
  entries,
  withHeads,
  height = 130,
  highlight,
}: {
  entries: LeagueEntry[];
  withHeads?: boolean;
  height?: number;
  highlight?: string;
}) {
  const max = Math.max(...entries.map((e) => e.score));
  return (
    <View style={{ flexDirection: 'row', justifyContent: 'space-around', alignItems: 'flex-end', height: height + 50 }}>
      {entries.map((e) => {
        const barHeight = Math.max(30, (e.score / max) * height);
        return (
          <View key={e.id} style={{ alignItems: 'center', gap: Spacing.xs }}>
            <AppText variant="caption">{e.score} L</AppText>
            {withHeads ? (
              <View style={{ width: 22, height: 22, borderRadius: 11, backgroundColor: Colors.white, marginBottom: 0 }} />
            ) : null}
            <View
              style={{
                width: 46,
                height: barHeight,
                backgroundColor: e.color,
                borderTopLeftRadius: 23,
                borderTopRightRadius: 23,
                borderWidth: highlight === e.id ? 2 : 0,
                borderColor: Colors.primaryDark,
              }}
            />
            <AppText variant="caption" style={highlight === e.id ? { color: Colors.primaryDark } : null}>
              {e.label}
            </AppText>
          </View>
        );
      })}
    </View>
  );
}
