import type { ComponentProps } from 'react';
import { SvgXml } from 'react-native-svg';

import { faces } from '@/components/people/faces';
import { getTeacher, ME } from '@/data/teachers';
import { cn } from '@/lib/cn';
import { getTopicColor } from '@/lib/topicColors';
import { Avatar } from '@/primitives/Avatar';

type PersonAvatarProps = Pick<ComponentProps<typeof Avatar>, 'size' | 'className'> & {
  personId: string;
};

// A person's drawn face on the color of the skill they teach; yours is on salmon.
export const PersonAvatar = ({ personId, size, className }: PersonAvatarProps) => {
  const face = faces[personId];
  const teacher = getTeacher(personId);
  return (
    <Avatar
      size={size}
      isYou={personId === ME}
      className={cn(teacher && getTopicColor(teacher.topic), className)}>
      {face ? <SvgXml xml={face} width="100%" height="100%" /> : null}
    </Avatar>
  );
};
