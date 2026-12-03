import type { ReactNode } from 'react';
import { View } from 'react-native';

import { TagList } from '@/components/people/TagList';
import { getTeacher, ME } from '@/data/teachers';
import type { CommunityRequest } from '@/data/types';
import { formatTimeAgo } from '@/lib/dates';
import { getShortName } from '@/lib/format';
import { Avatar } from '@/primitives/Avatar';
import { Card } from '@/primitives/Card';
import { Text } from '@/primitives/Text';

type RequestCardProps = { request: CommunityRequest; children?: ReactNode };

// A community request: who and when, title, what they need, tags, then any buttons.
export const RequestCard = ({ request, children }: RequestCardProps) => {
  const author =
    request.authorId === ME ? 'You' : getShortName(getTeacher(request.authorId)?.name ?? '');
  return (
    <Card className="gap-3">
      <View className="flex-row items-center gap-2">
        <Avatar size="sm" />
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
      <TagList tags={[request.topic, request.level, `${request.length} min`]} />
      {children}
    </Card>
  );
};
