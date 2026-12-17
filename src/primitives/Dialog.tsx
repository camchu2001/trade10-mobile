import { cssInterop } from 'nativewind';
import type { ReactNode } from 'react';
import { Modal, View } from 'react-native';
import { KeyboardAvoidingView, KeyboardToolbar } from 'react-native-keyboard-controller';

import { Text } from '@/primitives/Text';

// cssInterop, not remapProps: on phones, the animated view inside drops remapProps' styles.
cssInterop(KeyboardAvoidingView, { className: 'style' });

type DialogProps = {
  visible: boolean;
  title: string;
  message: string;
  onClose: () => void;
  children: ReactNode;
};

// A pop-up over a dimmed page: title, text, then its buttons (passed as children).
// It moves up when the keyboard opens, with its own Done bar on the keyboard (the page's bar
// would show dimmed behind it). Android's back button calls onClose.
export const Dialog = ({ visible, title, message, onClose, children }: DialogProps) => (
  <Modal
    visible={visible}
    transparent
    animationType="fade"
    statusBarTranslucent
    onRequestClose={onClose}>
    <KeyboardAvoidingView
      behavior="padding"
      className="flex-1 items-center justify-center bg-overlay px-5">
      <View accessibilityViewIsModal className="w-full gap-2 rounded-lg bg-surface p-5">
        <Text variant="subhead">{title}</Text>
        <Text variant="body-small" className="text-muted-foreground">
          {message}
        </Text>
        <View className="mt-3 gap-3">{children}</View>
      </View>
    </KeyboardAvoidingView>
    <KeyboardToolbar />
  </Modal>
);
