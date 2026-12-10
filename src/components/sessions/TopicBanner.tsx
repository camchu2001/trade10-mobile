import { cva, type VariantProps } from 'class-variance-authority';
import { View } from 'react-native';

import { TopicArt } from '@/components/sessions/TopicArt';
import type { Topic } from '@/data/types';
import { cn } from '@/lib/cn';
import { getTopicColor } from '@/lib/topicColors';
import { Chip } from '@/primitives/Chip';

// lg: the top of a session page, drawing in the middle.
// sm: a band across the top of a request card, drawing on the right, cut off at the bottom.
const bannerVariants = cva('overflow-hidden', {
  variants: {
    size: {
      lg: 'h-40 items-center justify-center rounded-lg',
      sm: 'h-20 flex-row items-end justify-end rounded-t-md pr-4',
    },
  },
  defaultVariants: { size: 'lg' },
});

const artSize = { lg: 'size-32', sm: '-mb-3.5 size-24' };

type TopicBannerProps = VariantProps<typeof bannerVariants> & { topic: Topic; className?: string };

// The skill's color and drawing with its tag in the corner, like the Featured card on Home.
export const TopicBanner = ({ topic, size, className }: TopicBannerProps) => (
  <View className={cn(bannerVariants({ size }), getTopicColor(topic), className)}>
    <Chip
      size="sm"
      label={topic}
      className={cn('absolute top-3', size === 'sm' ? 'left-4' : 'left-3')}
    />
    <TopicArt topic={topic} className={artSize[size ?? 'lg']} />
  </View>
);
