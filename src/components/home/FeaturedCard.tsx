import { router } from 'expo-router';
import ArrowRight from 'lucide-react-native/icons/arrow-right';
import { View } from 'react-native';

import { Rating } from '@/components/sessions/Rating';
import { TopicArt } from '@/components/sessions/TopicArt';
import { getPersonName } from '@/data/teachers';
import type { Session } from '@/data/types';
import { useTextScale } from '@/hooks/useTextScale';
import { cn } from '@/lib/cn';
import { getTopicColor } from '@/lib/topicColors';
import { getFirstName } from '@/lib/format';
import { Button, ButtonIcon, ButtonText } from '@/primitives/Button';
import { Chip } from '@/primitives/Chip';
import { Text } from '@/primitives/Text';

type FeaturedCardProps = { session: Session };

export const openBook = (sessionId: string): void =>
  router.push({ pathname: '/book/[id]', params: { id: sessionId } });

// One colored card in Home's featured deck: skill tag, title, teacher, shortest length, rating,
// Book, and the drawing. With bigger text, the rating moves under the teacher so it can't run
// into the drawing.
export const FeaturedCard = ({ session }: FeaturedCardProps) => {
  const isRatingOnOwnLine = useTextScale() > 1;
  return (
    <View className={cn('h-full flex-row rounded-lg p-4', getTopicColor(session.topic))}>
      <View className="flex-1 items-start gap-1">
        <Chip size="sm" label={session.topic} />
        <Text variant="subhead" weight="bold" numberOfLines={2} className="mt-1">
          {session.title}
        </Text>
        <View className={isRatingOnOwnLine ? 'gap-1' : 'flex-row items-center gap-1'}>
          <Text variant="label">
            with {getFirstName(getPersonName(session.teacherId))} · {Math.min(...session.lengths)}{' '}
            min{isRatingOnOwnLine ? '' : ' ·'}
          </Text>
          <Rating rating={session.rating} className="text-foreground" />
        </View>
        <View className="flex-1" />
        <Button
          size="sm"
          accessibilityLabel={`Book ${session.title}`}
          onPress={() => openBook(session.id)}>
          <ButtonText>Book</ButtonText>
          <ButtonIcon as={ArrowRight} />
        </Button>
      </View>
      <TopicArt topic={session.topic} className="self-center" />
    </View>
  );
};
