import type { Topic } from '@/data/types';

// One card color per skill, so a session looks the same on every screen (Spanish is always
// lilac). There are only 3 card colors, so Baking shares sage with Music. Other is grey.
const topicColors: Record<Topic, string> = {
  Music: 'bg-card-1',
  Languages: 'bg-card-2',
  Coding: 'bg-card-3',
  Baking: 'bg-card-1',
  Other: 'bg-subtle',
};

// The same colors as text classes, for drawings painted with currentColor.
const topicTextColors: Record<Topic, string> = {
  Music: 'text-card-1',
  Languages: 'text-card-2',
  Coding: 'text-card-3',
  Baking: 'text-card-1',
  Other: 'text-subtle',
};

export const getTopicColor = (topic: Topic): string => topicColors[topic];

export const getTopicTextColor = (topic: Topic): string => topicTextColors[topic];
