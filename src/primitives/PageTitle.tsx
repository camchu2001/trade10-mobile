import type { ReactNode } from 'react';
import { Pressable, View } from 'react-native';

import { Text } from '@/primitives/Text';

const holdTitleMs = 2000;

type PageTitleProps = {
  title: string;
  // A hidden action: holding the title for 2 seconds calls it.
  onHoldTitle?: () => void;
  children?: ReactNode;
};

// Big title at the top of a tab page, with optional buttons on the right.
export const PageTitle = ({ title, onHoldTitle, children }: PageTitleProps) => (
  <View className="min-h-12 flex-row items-center justify-between">
    {onHoldTitle ? (
      <Pressable accessible={false} delayLongPress={holdTitleMs} onLongPress={onHoldTitle}>
        <Text variant="headline">{title}</Text>
      </Pressable>
    ) : (
      <Text variant="headline">{title}</Text>
    )}
    {children ? <View className="flex-row items-center gap-2">{children}</View> : null}
  </View>
);
