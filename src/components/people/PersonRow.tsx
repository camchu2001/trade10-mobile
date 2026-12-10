import ChevronRight from 'lucide-react-native/icons/chevron-right';
import type { ReactNode } from 'react';
import { Pressable, View } from 'react-native';

import { Avatar } from '@/primitives/Avatar';
import { Icon } from '@/primitives/Icon';
import { Text } from '@/primitives/Text';

type PersonRowProps = {
  name: string;
  // Your own session: the photo is salmon, like everywhere you show up.
  isYou?: boolean;
  onPress: () => void;
  children?: ReactNode;
};

// The teacher under a session's title: photo, name, a rating line, and › to their profile.
export const PersonRow = ({ name, isYou, onPress, children }: PersonRowProps) => (
  <Pressable
    accessibilityRole="button"
    accessibilityHint="Opens their profile"
    onPress={onPress}
    className="min-h-11 flex-row items-center gap-3 active:opacity-80">
    <Avatar isYou={isYou} />
    <View className="flex-1">
      <Text weight="medium">{name}</Text>
      {children}
    </View>
    <Icon as={ChevronRight} className="text-muted-foreground" />
  </Pressable>
);
