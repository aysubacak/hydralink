import { View } from 'react-native';

import { Colors } from '@/constants/theme';

/**
 * The HydraHalo "8-segment feedback" ring from the poster.
 * Segments show time progress; the color shows the current state.
 */
export function SegmentRing({
  progress,
  color,
  size = 240,
  children,
}: {
  progress: number; // 0..1
  color: string;
  size?: number;
  children?: React.ReactNode;
}) {
  const segments = 8;
  const lit = Math.min(segments, Math.ceil(progress * segments));
  const segLength = size * 0.26;
  const segThickness = size * 0.07;
  const radius = size / 2 - segThickness;
  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      {Array.from({ length: segments }, (_, i) => {
        const angle = (i / segments) * 2 * Math.PI - Math.PI / 2 + Math.PI / segments;
        const x = size / 2 + radius * Math.cos(angle) - segLength / 2;
        const y = size / 2 + radius * Math.sin(angle) - segThickness / 2;
        return (
          <View
            key={i}
            style={{
              position: 'absolute',
              left: x,
              top: y,
              width: segLength,
              height: segThickness,
              borderRadius: segThickness / 2,
              backgroundColor: i < lit ? color : Colors.border,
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
