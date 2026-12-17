import { View, type ViewProps } from 'react-native';

import { Colors, Radius, Shadow, Spacing } from '@/constants/theme';

export function Card({ style, ...props }: ViewProps) {
  return (
    <View
      {...props}
      style={[
        { backgroundColor: Colors.surface, borderRadius: Radius.md, padding: Spacing.lg, ...Shadow },
        style,
      ]}
    />
  );
}
