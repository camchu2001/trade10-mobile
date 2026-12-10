import type { ReactNode } from 'react';
import { Modal, Pressable, View } from 'react-native';
import Animated, { SlideInDown } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Text } from '@/primitives/Text';
import { motionDuration } from '@/theme/tokens';

type SheetProps = {
  visible: boolean;
  title: string;
  onClose: () => void;
  // A small button on the right of the title, like Reset.
  action?: ReactNode;
  children: ReactNode;
};

// A panel that slides up from the bottom over a dimmed page. A tap on the dim part or Android's
// back button closes it. The slide is skipped when Reduce Motion is on.
export const Sheet = ({ visible, title, onClose, action, children }: SheetProps) => {
  const insets = useSafeAreaInsets();
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
      onRequestClose={onClose}>
      <View className="flex-1 justify-end">
        <Pressable
          accessibilityLabel="Close"
          onPress={onClose}
          className="absolute inset-0 bg-overlay"
        />
        {/* No classes on the animated view: on phones it drops them. */}
        <Animated.View entering={SlideInDown.duration(motionDuration.medium)}>
          <View
            accessibilityViewIsModal
            className="gap-3 rounded-t-lg bg-surface px-5 pt-2"
            style={{ paddingBottom: Math.max(insets.bottom, 20) }}>
            <View className="h-1 w-9 self-center rounded-full bg-subtle" />
            <View className="min-h-11 flex-row items-center justify-between">
              <Text variant="subhead">{title}</Text>
              {action}
            </View>
            {children}
          </View>
        </Animated.View>
      </View>
    </Modal>
  );
};
