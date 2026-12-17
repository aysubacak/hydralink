import { Text, type TextProps, type TextStyle } from 'react-native';

import { Colors, Fonts } from '@/constants/theme';

// Soft drop shadow used on page titles in the design (e.g. "Hello, Dide!").
const titleShadow: TextStyle = {
  textShadowColor: 'rgba(0,0,0,0.25)',
  textShadowOffset: { width: 0, height: 3 },
  textShadowRadius: 4,
};

type Variant = 'title' | 'heading' | 'subheading' | 'body' | 'label' | 'caption' | 'number';

const variants: Record<Variant, TextStyle> = {
  title: { fontFamily: Fonts.semibold, fontSize: 28, color: Colors.text, ...titleShadow },
  heading: { fontFamily: Fonts.semibold, fontSize: 26, color: Colors.text, ...titleShadow },
  subheading: { fontFamily: Fonts.semibold, fontSize: 16, color: Colors.text },
  body: { fontFamily: Fonts.regular, fontSize: 15, color: Colors.text, lineHeight: 21 },
  label: { fontFamily: Fonts.medium, fontSize: 16, color: Colors.textSecondary },
  caption: { fontFamily: Fonts.regular, fontSize: 11, color: Colors.textSecondary },
  number: { fontFamily: Fonts.semibold, fontSize: 28, color: Colors.text },
};

export function AppText({
  variant = 'body',
  color,
  center,
  style,
  ...props
}: TextProps & { variant?: Variant; color?: string; center?: boolean }) {
  return (
    <Text
      {...props}
      style={[variants[variant], color ? { color } : null, center ? { textAlign: 'center' } : null, style]}
    />
  );
}
