import ChevronRight from 'lucide-react-native/icons/chevron-right';
import type { ReactNode } from 'react';
import { Pressable, View } from 'react-native';

import { Avatar } from '@/primitives/Avatar';
import { Icon } from '@/primitives/Icon';
import { Text } from '@/primitives/Text';

type ListRowProps = { title: string; subtitle?: string; onPress: () => void; action?: ReactNode };

// A tappable card row: avatar, title and subtitle, then a › or an action button.
export const ListRow = ({ title, subtitle, onPress, action }: ListRowProps) => (
  <Pressable
    accessibilityRole="button"
    onPress={onPress}
    className="min-h-16 flex-row items-center gap-3 rounded-md border border-border px-4 py-3 active:opacity-80">
    <Avatar />
    <View className="flex-1">
      <Text weight="medium" numberOfLines={1}>
        {title}
      </Text>
      {subtitle ? (
        <Text variant="body-small" className="text-muted-foreground" numberOfLines={1}>
          {subtitle}
        </Text>
      ) : null}
    </View>
    {action ?? <Icon as={ChevronRight} className="text-muted-foreground" />}
  </Pressable>
);
