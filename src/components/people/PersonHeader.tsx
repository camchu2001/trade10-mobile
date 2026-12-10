import type { ReactNode } from 'react';
import { View } from 'react-native';

import { Avatar } from '@/primitives/Avatar';
import { Text } from '@/primitives/Text';

type PersonHeaderProps = {
  name: string;
  headline: string;
  // Your own profile: the avatar is salmon.
  isYou?: boolean;
  children?: ReactNode;
};

// Centered photo, name and headline at the top of a profile, then the rating or credit pill.
export const PersonHeader = ({ name, headline, isYou, children }: PersonHeaderProps) => (
  <View className="items-center gap-1 py-2">
    <Avatar size="xl" isYou={isYou} className="mb-2" />
    <Text variant="title" className="text-center">
      {name}
    </Text>
    <Text variant="body-small" className="text-center text-muted-foreground">
      {headline}
    </Text>
    {children ? <View className="mt-1">{children}</View> : null}
  </View>
);
