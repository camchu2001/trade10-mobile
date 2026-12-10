import Check from 'lucide-react-native/icons/check';
import { useEffect } from 'react';
import { AccessibilityInfo, Pressable, View } from 'react-native';
import Animated, { FadeInUp, FadeOutUp, ReduceMotion } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { create } from 'zustand';

import { Icon } from '@/primitives/Icon';
import { Text } from '@/primitives/Text';
import { motionDuration } from '@/theme/tokens';

// How long a message stays up.
const shownMs = 3000;

type ToastMessage = { id: number; text: string };

const useToastStore = create<{ toast: ToastMessage | null }>()(() => ({ toast: null }));

let toastCount = 0;

// Shows a short message at the top of the screen, from any page, e.g. "Booking canceled".
export const showToast = (text: string): void =>
  useToastStore.setState({ toast: { id: toastCount++, text } });

const hideToast = (): void => useToastStore.setState({ toast: null });

const slideIn = FadeInUp.duration(motionDuration.medium).reduceMotion(ReduceMotion.System);
const slideOut = FadeOutUp.duration(motionDuration.fast).reduceMotion(ReduceMotion.System);

// Placed once in the root layout, over every page. The message hides after `shownMs`
// or on a tap, and screen readers read it out.
export const Toast = () => {
  const toast = useToastStore((state) => state.toast);
  const insets = useSafeAreaInsets();

  useEffect(() => {
    if (!toast) return undefined;
    AccessibilityInfo.announceForAccessibility(toast.text);
    const timer = setTimeout(hideToast, shownMs);
    return () => clearTimeout(timer);
  }, [toast]);

  return (
    <View
      className="pointer-events-box-none absolute inset-x-0 items-center px-5 pt-2"
      style={{ top: insets.top }}>
      {toast ? (
        <Animated.View key={toast.id} entering={slideIn} exiting={slideOut}>
          <Pressable
            accessibilityRole="alert"
            onPress={hideToast}
            className="flex-row items-center gap-2 rounded-md bg-primary px-4 py-3 shadow-soft">
            <Icon as={Check} size="sm" className="text-primary-foreground" />
            <Text variant="body-small" weight="medium" className="shrink text-primary-foreground">
              {toast.text}
            </Text>
          </Pressable>
        </Animated.View>
      ) : null}
    </View>
  );
};
