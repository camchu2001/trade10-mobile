import type { LucideIcon } from 'lucide-react-native';
import type { ReactNode } from 'react';
import { View } from 'react-native';

import { Icon } from '@/primitives/Icon';
import { Text } from '@/primitives/Text';

type EmptyStateProps = { icon: LucideIcon; title: string; message?: string; children?: ReactNode };

// Shown when there's nothing to list: icon in a grey circle, title, one line, then any buttons.
export const EmptyState = ({ icon, title, message, children }: EmptyStateProps) => (
  <View className="items-center gap-2 px-6 py-10">
    <View className="mb-2 size-14 items-center justify-center rounded-full bg-muted">
      <Icon as={icon} size="lg" className="text-muted-foreground" />
    </View>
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
