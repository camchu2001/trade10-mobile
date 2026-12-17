import type { LucideIcon } from 'lucide-react-native';
import CakeSlice from 'lucide-react-native/icons/cake-slice';
import CodeXml from 'lucide-react-native/icons/code-xml';
import MessagesSquare from 'lucide-react-native/icons/messages-square';
import Music from 'lucide-react-native/icons/music';
import Sparkles from 'lucide-react-native/icons/sparkles';
import { View } from 'react-native';

import type { Topic } from '@/data/types';
import { cn } from '@/lib/cn';
import { getTopicColor } from '@/lib/topicColors';
import { Icon } from '@/primitives/Icon';

const topicIcons: Record<Topic, LucideIcon> = {
  Music,
  Languages: MessagesSquare,
  Coding: CodeXml,
  Baking: CakeSlice,
  Other: Sparkles,
};

type TopicTileProps = { topic: Topic };

// A small square in the skill's color with its icon, at the start of a session row.
export const TopicTile = ({ topic }: TopicTileProps) => (
  <View className={cn('size-10 items-center justify-center rounded-sm', getTopicColor(topic))}>
    <Icon as={topicIcons[topic]} />
  </View>
);
