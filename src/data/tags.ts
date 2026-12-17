import type { Topic } from '@/data/types';

// The tags New request suggests, by skill.
export const suggestedTags: Record<Topic, string[]> = {
  Music: [
    'Music',
    'Guitar',
    'Piano',
    'Singing',
    'Ukulele',
    'Drums',
    'Music theory',
    'Sheet music',
    'Strumming',
    'Fingerstyle',
  ],
  Languages: [
    'Languages',
    'Spanish',
    'French',
    'Japanese',
    'English',
    'Pronunciation',
    'Grammar',
    'Conversation',
    'Hiragana',
    'Travel phrases',
  ],
  Coding: [
    'Coding',
    'Python',
    'JavaScript',
    'HTML',
    'CSS',
    'Git',
    'Debugging',
    'Web design',
    'Command line',
  ],
  Baking: ['Baking', 'Sourdough', 'Bread', 'Cookies', 'Pie crust', 'Cakes', 'Pastry'],
  Other: [],
};
