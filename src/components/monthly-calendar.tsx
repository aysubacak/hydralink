import { View } from 'react-native';

import { Colors, Fonts, Spacing } from '@/constants/theme';
import { calendarDays, calendarMonth } from '@/data/mock';

import { AppText } from './app-text';
import { Card } from './card';

// Soft day colors from the design's monthly calendar.
const dayColor = {
  saved: '#A9BFE2',
  near: '#F2CB5B',
  over: '#E0806F',
  none: '#BDBDBD',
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
        <AppText style={{ fontFamily: Fonts.regular, fontSize: 22, color: Colors.textSecondary }}>
          <AppText style={{ fontFamily: Fonts.bold, fontSize: 22, color: Colors.textSecondary }}>
            {calendarMonth.label.split(' ')[0]}
          </AppText>{' '}
          {calendarMonth.label.split(' ')[1]}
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
                    width: 32,
                    height: 32,
                    borderRadius: 16,
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: state ? dayColor[state] : '#E2E2E2',
                  }}>
                  <AppText style={{ fontFamily: Fonts.medium, fontSize: 13, color: state ? Colors.white : Colors.textMuted }}>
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
