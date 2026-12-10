import Check from 'lucide-react-native/icons/check';
import Sparkle from 'lucide-react-native/icons/sparkle';
import { useEffect } from 'react';
import { View } from 'react-native';

import type { Topic } from '@/data/types';
import { cn } from '@/lib/cn';
import { playSuccessHaptic } from '@/lib/haptics';
import { getTopicColor } from '@/lib/topicColors';
import { Icon } from '@/primitives/Icon';
import { Text } from '@/primitives/Text';

type SuccessHeaderProps = { title: string; message: string; topic: Topic };

// A check in the skill's color with sparkles, title and one line, for "done" pages (booked,
// published, session complete). The phone gives a success buzz when it appears.
export const SuccessHeader = ({ title, message, topic }: SuccessHeaderProps) => {
  useEffect(() => {
    playSuccessHaptic();
  }, []);

  return (
    <View className="items-center gap-2 px-3 pb-2 pt-16">
      <View className="mb-2 h-28 w-44 items-center justify-center">
        <View
          className={cn('size-24 items-center justify-center rounded-full', getTopicColor(topic))}>
          <Icon as={Check} size="xl" strokeWidth={2.5} />
        </View>
        <View className="absolute left-3 top-1">
          <Icon as={Sparkle} filled />
        </View>
        <View className="absolute right-3 top-4">
          <Icon as={Sparkle} size="sm" filled />
        </View>
        <View className="absolute bottom-5 right-6">
          <Icon as={Sparkle} size="sm" filled />
        </View>
        <View className="absolute bottom-4 left-6">
          <Icon as={Sparkle} size="sm" filled />
        </View>
      </View>
      <Text variant="title" className="text-center">
        {title}
      </Text>
      <Text variant="body-small" className="text-center text-muted-foreground">
        {message}
      </Text>
    </View>
  );
};
