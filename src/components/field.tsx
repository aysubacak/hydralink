import { TextInput, View, type TextInputProps } from 'react-native';

import { Colors, Fonts, Radius, Spacing } from '@/constants/theme';

import { AppText } from './app-text';

export function Field({ label, style, ...props }: TextInputProps & { label: string }) {
  return (
    <View style={[{ gap: 4, flex: 1 }, style]}>
      <AppText variant="caption">{label}</AppText>
      <TextInput
        placeholderTextColor={Colors.textMuted}
        {...props}
        style={{
          backgroundColor: Colors.white,
          borderRadius: Radius.md,
          paddingHorizontal: Spacing.lg,
          paddingVertical: 12,
          fontFamily: Fonts.medium,
          fontSize: 15,
          color: Colors.text,
        }}
      />
    </View>
  );
}
