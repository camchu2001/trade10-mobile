import CircleAlert from 'lucide-react-native/icons/circle-alert';
import RotateCw from 'lucide-react-native/icons/rotate-cw';
import { useEffect } from 'react';
import { AccessibilityInfo, View } from 'react-native';

import { Button, ButtonIcon, ButtonText } from '@/primitives/Button';
import { EmptyState } from '@/primitives/EmptyState';
import { Icon } from '@/primitives/Icon';

type ErrorStateProps = { title?: string; message?: string; onRetry: () => void };

// Shown when something fails to load: the EmptyState look with a "Try again" button.
export const ErrorState = ({
  title = 'Something went wrong',
  message = "We couldn't load this. Please try again.",
  onRetry,
}: ErrorStateProps) => {
  // Screen readers read it out as soon as it appears.
  useEffect(() => {
    AccessibilityInfo.announceForAccessibility(`${title}. ${message}`);
  }, [title, message]);

  return (
    <EmptyState
      art={
        <View className="size-14 items-center justify-center rounded-full bg-muted">
          <Icon as={CircleAlert} size="lg" className="text-muted-foreground" />
        </View>
      }
      title={title}
      message={message}>
      <Button variant="secondary" onPress={onRetry}>
        <ButtonIcon as={RotateCw} />
        <ButtonText>Try again</ButtonText>
      </Button>
    </EmptyState>
  );
};
