import type { ReactNode } from 'react';
import { ScrollView, View, type ViewStyle } from 'react-native';

import { Colors, Spacing } from '@/constants/theme';

import { AppText } from './app-text';
import { HydraHeader } from './hydra-header';

/** Standard page: HydraLink header, optional title and scrollable content. */
export function Screen({
  title,
  children,
  onBack,
  headerRight,
  scroll = true,
  contentStyle,
  footer,
}: {
  title?: string;
  children: ReactNode;
  onBack?: () => void;
  headerRight?: ReactNode;
  scroll?: boolean;
  contentStyle?: ViewStyle;
  footer?: ReactNode;
}) {
  const content = (
    <>
      {title ? (
        <AppText variant="heading" style={{ marginBottom: Spacing.md }}>
          {title}
        </AppText>
      ) : null}
      {children}
    </>
  );
  const padding: ViewStyle = { padding: Spacing.lg, gap: Spacing.md, ...contentStyle };
  return (
    <View style={{ flex: 1, backgroundColor: Colors.background }}>
      <HydraHeader onBack={onBack} right={headerRight} />
      {scroll ? (
        <ScrollView contentContainerStyle={[padding, { paddingBottom: Spacing.xxl }]}>{content}</ScrollView>
      ) : (
        <View style={[{ flex: 1 }, padding]}>{content}</View>
      )}
      {footer}
    </View>
  );
}
