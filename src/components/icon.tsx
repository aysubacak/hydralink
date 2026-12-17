import { MaterialCommunityIcons } from '@expo/vector-icons';
import type { ComponentProps } from 'react';

export type IconName = ComponentProps<typeof MaterialCommunityIcons>['name'];

/** Thin wrapper so screens can pass icon names stored as plain strings in mock data. */
export function Icon({
  name,
  size = 24,
  color,
  style,
}: {
  name: string;
  size?: number;
  color: string;
  style?: ComponentProps<typeof MaterialCommunityIcons>['style'];
}) {
  return <MaterialCommunityIcons name={name as IconName} size={size} color={color} style={style} />;
}
