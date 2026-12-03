import ChevronRight from 'lucide-react-native/icons/chevron-right';
import ImageIcon from 'lucide-react-native/icons/image';
import type { ReactNode } from 'react';
import { Pressable, View } from 'react-native';

import { Avatar } from '@/primitives/Avatar';
import { Icon } from '@/primitives/Icon';
import { Text } from '@/primitives/Text';

type ListRowProps = {
  title: string;
  subtitle?: string;
  // What sits on the left: a person (default), a photo spot, or nothing.
  leading?: 'avatar' | 'image' | 'none';
  onPress: () => void;
  // Replaces the ›, e.g. a "Join" button or a rating.
  action?: ReactNode;
  // Extra lines under the subtitle.
  children?: ReactNode;
};

// A tappable card row: avatar, title and subtitle, then a › or an action.
export const ListRow = ({
  title,
  subtitle,
  leading = 'avatar',
  onPress,
  action,
  children,
}: ListRowProps) => (
  <Pressable
    accessibilityRole="button"
    onPress={onPress}
    className="min-h-16 flex-row items-center gap-3 rounded-md border border-border px-4 py-3 active:opacity-80">
    {leading === 'avatar' ? <Avatar /> : null}
    {leading === 'image' ? (
      <View className="size-10 items-center justify-center rounded-sm bg-muted">
        <Icon as={ImageIcon} className="text-subtle" />
      </View>
    ) : null}
    <View className="flex-1 gap-0.5">
      <Text weight="medium" numberOfLines={1}>
        {title}
      </Text>
      {subtitle ? (
        <Text variant="body-small" className="text-muted-foreground" numberOfLines={1}>
          {subtitle}
        </Text>
      ) : null}
      {children}
    </View>
    {action ?? <Icon as={ChevronRight} className="text-muted-foreground" />}
  </Pressable>
);
