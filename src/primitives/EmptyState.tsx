import type { ReactNode } from 'react';
import { View } from 'react-native';

import { Text } from '@/primitives/Text';

type EmptyStateProps = { art: ReactNode; title: string; message?: string; children?: ReactNode };

// Shown when there's nothing to list: a small drawing, title, one line, then any buttons.
export const EmptyState = ({ art, title, message, children }: EmptyStateProps) => (
  <View className="items-center gap-2 px-6 py-10">
    <View className="mb-2">{art}</View>
    <Text variant="subhead" className="text-center">
      {title}
    </Text>
    {message ? (
      <Text variant="body-small" className="text-center text-muted-foreground">
        {message}
      </Text>
    ) : null}
    {children ? (
      <View className="mt-3 flex-row flex-wrap justify-center gap-3">{children}</View>
    ) : null}
  </View>
);
