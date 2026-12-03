import type { ReactNode } from 'react';
import { View } from 'react-native';

import { Text } from '@/primitives/Text';

type PageTitleProps = {
  title: string;
  children?: ReactNode;
};

// Big title at the top of a tab page, with optional buttons on the right.
export const PageTitle = ({ title, children }: PageTitleProps) => (
  <View className="min-h-12 flex-row items-center justify-between">
    <Text variant="headline">{title}</Text>
    {children ? <View className="flex-row items-center gap-2">{children}</View> : null}
  </View>
);
