import { View } from 'react-native';

import { Colors, Spacing } from '@/constants/theme';
import { calendarDays, calendarMonth } from '@/data/mock';

import { AppText } from './app-text';
import { Card } from './card';

const dayColor = {
  saved: Colors.iceBlue,
  near: Colors.amber,
  over: Colors.coral,
  none: Colors.textMuted,
} as const;

const weekdays = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

export function MonthlyCalendar() {
  const cells: (number | null)[] = [
    ...Array.from({ length: calendarMonth.firstWeekday }, () => null),
    ...Array.from({ length: calendarMonth.days }, (_, i) => i + 1),
  ];
  return (
    <Card>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: Spacing.md }}>
        <AppText variant="subheading" color={Colors.textSecondary}>
          {calendarMonth.label}
        </AppText>
        <AppText variant="label">Monthly Calendar</AppText>
      </View>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
        {weekdays.map((d, i) => (
          <View key={`w${i}`} style={{ width: `${100 / 7}%`, alignItems: 'center', marginBottom: 6 }}>
            <AppText variant="caption">{d}</AppText>
          </View>
        ))}
        {cells.map((day, i) => {
          const state = day ? calendarDays[day] : undefined;
          return (
            <View key={i} style={{ width: `${100 / 7}%`, alignItems: 'center', marginBottom: 6 }}>
              {day ? (
                <View
                  style={{
                    width: 26,
                    height: 26,
                    borderRadius: 13,
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: state ? dayColor[state] : Colors.background,
                    opacity: state === 'none' ? 0.5 : 1,
                  }}>
                  <AppText variant="caption" color={state ? Colors.white : Colors.textSecondary}>
                    {day}
                  </AppText>
                </View>
              ) : null}
            </View>
          );
        })}
      </View>
      <View style={{ flexDirection: 'row', gap: Spacing.md, marginTop: Spacing.sm, flexWrap: 'wrap' }}>
        {(
          [
            ['saved', 'In target'],
            ['near', 'Near limit'],
            ['over', 'Over'],
          ] as const
        ).map(([k, label]) => (
          <View key={k} style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
            <View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: dayColor[k] }} />
            <AppText variant="caption">{label}</AppText>
          </View>
        ))}
      </View>
    </Card>
  );
}
