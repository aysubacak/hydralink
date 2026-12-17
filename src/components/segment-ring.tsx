import { useEffect, useRef } from 'react';
import { Animated, Easing, Platform, View } from 'react-native';

import { Colors } from '@/constants/theme';

/**
 * The HydraHalo "8-segment feedback" ring from the presentation.
 * Segments show time progress; the color shows the current state.
 * With `pulse` the lit segments breathe (deep coral warning after the target).
 */
export function SegmentRing({
  lit,
  color,
  pulse,
  size = 240,
  children,
}: {
  lit: number; // 0..8
  color: string;
  pulse?: boolean;
  size?: number;
  children?: React.ReactNode;
}) {
  const segments = 8;
  const segLength = size * 0.26;
  const segThickness = size * 0.07;
  const radius = size / 2 - segThickness;
  const opacity = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (!pulse) {
      opacity.setValue(1);
      return;
    }
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, { toValue: 0.25, duration: 700, easing: Easing.inOut(Easing.ease), useNativeDriver: Platform.OS !== 'web' }),
        Animated.timing(opacity, { toValue: 1, duration: 700, easing: Easing.inOut(Easing.ease), useNativeDriver: Platform.OS !== 'web' }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [pulse, opacity]);

  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      {Array.from({ length: segments }, (_, i) => {
        const angle = (i / segments) * 2 * Math.PI - Math.PI / 2 + Math.PI / segments;
        const x = size / 2 + radius * Math.cos(angle) - segLength / 2;
        const y = size / 2 + radius * Math.sin(angle) - segThickness / 2;
        const on = i < lit;
        return (
          <Animated.View
            key={i}
            style={{
              position: 'absolute',
              left: x,
              top: y,
              width: segLength,
              height: segThickness,
              borderRadius: segThickness / 2,
              backgroundColor: on ? color : Colors.border,
              opacity: on ? opacity : 1,
              transform: [{ rotate: `${(angle * 180) / Math.PI + 90}deg` }],
            }}
          />
        );
      })}
      <View
        style={{
          width: size * 0.66,
          height: size * 0.66,
          borderRadius: size,
          backgroundColor: Colors.surface,
          alignItems: 'center',
          justifyContent: 'center',
        }}>
        {children}
      </View>
    </View>
  );
}
