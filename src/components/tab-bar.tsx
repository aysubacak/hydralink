import type { BottomTabBarProps } from 'expo-router/js-tabs';
import { Pressable, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Colors, Fonts, Spacing } from '@/constants/theme';

import { AppText } from './app-text';
import { Icon } from './icon';

const meta: Record<string, { label: string; icon: string; activeIcon: string }> = {
  community: { label: 'Community', icon: 'account-multiple', activeIcon: 'account-multiple' },
  index: { label: 'Home', icon: 'home-outline', activeIcon: 'home-outline' },
  profile: { label: 'Profile', icon: 'account-outline', activeIcon: 'account-outline' },
};

/** White bottom bar with Community / Home / Profile, as in the poster. */
const order = ['community', 'index', 'profile'];

export function TabBar({ state, navigateToTab }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  return (
    <View
      style={{
        flexDirection: 'row',
        backgroundColor: Colors.white,
        borderTopLeftRadius: 28,
        borderTopRightRadius: 28,
        paddingTop: Spacing.md,
        paddingHorizontal: Spacing.sm,
        paddingBottom: Math.max(insets.bottom, Spacing.md),
      }}>
      {order.map((name) => {
        const index = state.routes.findIndex((r) => r.name === name);
        const route = state.routes[index];
        const m = meta[name];
        if (!route || !m) return null;
        const focused = state.index === index;
        return (
          <Pressable
            key={route.key}
            accessibilityRole="tab"
            accessibilityState={{ selected: focused }}
            onPress={() => {
              if (!focused) navigateToTab(route.key);
            }}
            style={{ flex: 1, alignItems: 'center', gap: 2 }}>
            <Icon name={focused ? m.activeIcon : m.icon} size={40} color={focused ? '#2F2F2F' : '#7A7A7A'} />
            <AppText style={{ fontFamily: focused ? Fonts.bold : Fonts.medium, fontSize: 11, color: focused ? Colors.text : Colors.textSecondary }}>
              {m.label}
            </AppText>
            <View style={{ height: 5, width: '80%', borderRadius: 3, backgroundColor: focused ? '#3A3A3A' : Colors.border, marginTop: 8 }} />
          </Pressable>
        );
      })}
    </View>
  );
}
