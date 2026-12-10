import type { Topic } from '@/data/types';

// One card color per skill, so a session looks the same on every screen (Spanish is always
// lilac). There are only 3 card colors, so Baking shares sage with Music.
const topicColors: Record<Topic, string> = {
  Music: 'bg-card-1',
  Languages: 'bg-card-2',
  Coding: 'bg-card-3',
  Baking: 'bg-card-1',
};

export const getTopicColor = (topic: Topic): string => topicColors[topic];
