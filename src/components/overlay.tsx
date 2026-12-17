import type { ReactNode } from 'react';
import { Modal, Pressable, View } from 'react-native';

import { Colors, Radius, Spacing } from '@/constants/theme';

/** Dimmed pop-up used for Shower Selection, Cabin Selection and Borrow Time. */
export function Overlay({
  visible,
  onClose,
  children,
}: {
  visible: boolean;
  onClose: () => void;
  children: ReactNode;
}) {
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable
        onPress={onClose}
        style={{ flex: 1, backgroundColor: Colors.overlay, alignItems: 'center', justifyContent: 'center', padding: Spacing.xl }}>
        <Pressable
          onPress={() => {}}
          style={{
            backgroundColor: Colors.surface,
            borderRadius: Radius.lg,
            padding: Spacing.xl,
            width: '100%',
            maxWidth: 340,
            gap: Spacing.md,
          }}>
          {children}
        </Pressable>
      </Pressable>
    </Modal>
  );
}
