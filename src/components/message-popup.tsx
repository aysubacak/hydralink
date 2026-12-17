import { useEffect } from 'react';
import { Modal, Pressable, View } from 'react-native';

import { Colors, Fonts, Radius, Shadow, Spacing } from '@/constants/theme';

import { AppText } from './app-text';

/**
 * Small white pop-up with one line of text, like "Connected!" in the design.
 * Closes itself after `duration` ms (or on tap) and then calls onDone.
 */
export function MessagePopup({
  message,
  onDone,
  duration = 1400,
  color = Colors.text,
}: {
  message?: string;
  onDone: () => void;
  duration?: number;
  color?: string;
}) {
  useEffect(() => {
    if (!message) return;
    const t = setTimeout(onDone, duration);
    return () => clearTimeout(t);
  }, [message, duration, onDone]);

  return (
    <Modal visible={!!message} transparent animationType="fade" onRequestClose={onDone}>
      <Pressable
        onPress={onDone}
        style={{ flex: 1, backgroundColor: Colors.overlay, alignItems: 'center', justifyContent: 'center', padding: Spacing.xl }}>
        <View
          style={{
            backgroundColor: Colors.surface,
            borderRadius: Radius.lg,
            paddingVertical: Spacing.xl,
            paddingHorizontal: Spacing.xl,
            maxWidth: 320,
            width: '100%',
            ...Shadow,
          }}>
          <AppText style={{ fontFamily: Fonts.semibold, fontSize: 18, color, textAlign: 'center' }}>{message}</AppText>
        </View>
      </Pressable>
    </Modal>
  );
}
