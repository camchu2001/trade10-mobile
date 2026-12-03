import { type ClassValue, clsx } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

// Teaches tailwind-merge our text sizes, so `text-body` and `text-foreground` don't cancel out.
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      'font-size': [
        { text: ['display', 'headline', 'title', 'subhead', 'body', 'body-small', 'label'] },
      ],
    },
  },
});

// Joins class names; when two classes set the same thing, the last one wins.
export const cn = (...inputs: ClassValue[]): string => twMerge(clsx(inputs));
