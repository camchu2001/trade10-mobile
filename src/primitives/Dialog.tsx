import type { ReactNode } from 'react';
import { Modal, View } from 'react-native';

import { Text } from '@/primitives/Text';

type DialogProps = {
  visible: boolean;
  title: string;
  message: string;
  onClose: () => void;
  children: ReactNode;
};

// A pop-up over a dimmed page: title, text, then its buttons (passed as children).
// Android's back button calls onClose.
export const Dialog = ({ visible, title, message, onClose, children }: DialogProps) => (
  <Modal
    visible={visible}
    transparent
    animationType="fade"
    statusBarTranslucent
    onRequestClose={onClose}>
    <View className="flex-1 items-center justify-center bg-overlay px-5">
      <View accessibilityViewIsModal className="w-full gap-2 rounded-lg bg-card p-5">
        <Text variant="subhead">{title}</Text>
        <Text variant="body-small" className="text-muted-foreground">
          {message}
        </Text>
        <View className="mt-3 gap-3">{children}</View>
      </View>
    </View>
  </Modal>
);
