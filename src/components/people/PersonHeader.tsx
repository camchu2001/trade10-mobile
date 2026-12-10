import Sparkle from 'lucide-react-native/icons/sparkle';
import type { ReactNode } from 'react';
import { View } from 'react-native';

import { PersonAvatar } from '@/components/people/PersonAvatar';
import { TopicArt } from '@/components/sessions/TopicArt';
import type { Topic } from '@/data/types';
import { cn } from '@/lib/cn';
import { getTopicColor } from '@/lib/topicColors';
import { Icon } from '@/primitives/Icon';
import { Text } from '@/primitives/Text';

type PersonHeaderProps = {
  personId: string;
  name: string;
  headline: string;
  // A teacher's skill: adds a band in its color, with the photo sitting on its bottom edge.
  topic?: Topic;
  children?: ReactNode;
};

// Centered photo, name and headline at the top of a profile, then the rating or credit pill.
export const PersonHeader = ({ personId, name, headline, topic, children }: PersonHeaderProps) => (
  <View>
    {topic ? (
      <View
        className={cn(
          'h-28 flex-row items-end justify-end overflow-hidden rounded-lg pr-4',
          getTopicColor(topic),
        )}>
        <View className="absolute left-5 top-5">
          <Icon as={Sparkle} filled className="text-surface" />
        </View>
        <View className="absolute left-14 top-14">
          <Icon as={Sparkle} size="sm" filled className="text-surface" />
        </View>
        <TopicArt topic={topic} className="-mb-3.5 size-24" />
      </View>
    ) : null}
    <View className={cn('items-center gap-1 py-2', topic && '-mt-12 pt-0')}>
      <PersonAvatar
        personId={personId}
        size={topic ? '2xl' : 'xl'}
        className={cn('mb-2', topic && 'border-4 border-surface')}
      />
      <Text variant="title" className="text-center">
        {name}
      </Text>
      <Text variant="body-small" className="text-center text-muted-foreground">
        {headline}
      </Text>
      {children ? <View className="mt-1">{children}</View> : null}
    </View>
  </View>
);
