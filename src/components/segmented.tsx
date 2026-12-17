import { Pressable, View } from 'react-native';

import { Colors, Fonts, Radius } from '@/constants/theme';

import { AppText } from './app-text';

export function Segmented<T extends string>({
  options,
  value,
  onChange,
}: {
  options: { value: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <View style={{ flexDirection: 'row', backgroundColor: Colors.white, borderRadius: Radius.pill, padding: 4 }}>
      {options.map((o) => {
        const active = o.value === value;
        return (
          <Pressable
            key={o.value}
            onPress={() => onChange(o.value)}
            style={{
              flex: 1,
              paddingVertical: 10,
              borderRadius: Radius.pill,
              backgroundColor: active ? Colors.primary : 'transparent',
              alignItems: 'center',
            }}>
            <AppText style={{ fontFamily: Fonts.semibold, fontSize: 14, color: active ? Colors.white : Colors.textSecondary }}>
              {o.label}
            </AppText>
          </Pressable>
        );
      })}
    </View>
  );
}
