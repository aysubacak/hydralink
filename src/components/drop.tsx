import { Image } from 'react-native';

import { Images } from '@/constants/images';
import type { DropState } from '@/data/mock';

/** Glossy water drop from the design: blue = saved, red = over target. */
export function Drop({ state, size = 40 }: { state: DropState; size?: number }) {
  return (
    <Image
      source={state === 'over' ? Images.dropRed : Images.dropBlue}
      style={{ width: size * 0.72, height: size, opacity: state === 'empty' ? 0.3 : 1 }}
      resizeMode="contain"
    />
  );
}
