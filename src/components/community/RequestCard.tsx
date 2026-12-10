import type { ReactNode } from 'react';
import { View } from 'react-native';

import { TagList } from '@/components/people/TagList';
import { TopicBanner } from '@/components/sessions/TopicBanner';
import { getPersonName, ME } from '@/data/teachers';
import type { CommunityRequest } from '@/data/types';
import { formatTimeAgo } from '@/lib/dates';
import { getShortName } from '@/lib/format';
import { Avatar } from '@/primitives/Avatar';
import { Card } from '@/primitives/Card';
import { Text } from '@/primitives/Text';

type RequestCardProps = { request: CommunityRequest; children?: ReactNode };

// A community request: a band in its skill's color, who and when, title, what they need,
// tags, then any buttons.
export const RequestCard = ({ request, children }: RequestCardProps) => {
  const author = request.authorId === ME ? 'You' : getShortName(getPersonName(request.authorId));
  return (
    <Card className="gap-3">
      <TopicBanner size="sm" topic={request.topic} className="-mx-4 -mt-4" />
      <View className="flex-row items-center gap-2">
        <Avatar size="sm" isYou={request.authorId === ME} />
        <View>
          <Text variant="body-small" weight="semibold">
            {author}
          </Text>
          <Text variant="label" className="text-muted-foreground">
            {request.authorId === ME ? '' : 'Posted '}
            {formatTimeAgo(request.postedAt)}
          </Text>
        </View>
      </View>
      <View className="gap-1">
        <Text weight="semibold">{request.title}</Text>
        <Text variant="body-small" className="text-muted-foreground">
          {request.need}
        </Text>
      </View>
      <TagList tags={[request.level, `${request.length} min`]} />
      {children}
    </Card>
  );
};
