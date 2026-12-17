import type { BottomTabBarProps } from 'expo-router/js-tabs';
import { Pressable, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Colors, Fonts, Spacing } from '@/constants/theme';

import { AppText } from './app-text';
import { Icon } from './icon';

const meta: Record<string, { label: string; icon: string; activeIcon: string }> = {
  community: { label: 'Community', icon: 'account-group-outline', activeIcon: 'account-group' },
  index: { label: 'Home', icon: 'home-outline', activeIcon: 'home' },
  profile: { label: 'Profile', icon: 'account-outline', activeIcon: 'account' },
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
        borderTopLeftRadius: 22,
        borderTopRightRadius: 22,
        paddingTop: Spacing.md,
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
            <Icon name={focused ? m.activeIcon : m.icon} size={28} color={focused ? Colors.text : Colors.textMuted} />
            <AppText style={{ fontFamily: focused ? Fonts.bold : Fonts.medium, fontSize: 11, color: focused ? Colors.text : Colors.textMuted }}>
              {m.label}
            </AppText>
            <View style={{ height: 3, width: 40, borderRadius: 2, backgroundColor: focused ? Colors.text : 'transparent', marginTop: 2 }} />
          </Pressable>
        );
      })}
    </View>
  );
}
