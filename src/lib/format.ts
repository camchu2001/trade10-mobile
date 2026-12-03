import type { Length } from '@/data/types';

// "Lucía Gómez" → "Lucía".
export const getFirstName = (name: string): string => name.split(' ')[0];

// "15 · 30 min".
export const formatLengths = (lengths: Length[]): string => `${lengths.join(' · ')} min`;

// "Priya Shah" → "Priya S.".
export const getShortName = (name: string): string => {
  const [first, last] = name.split(' ');
  return last ? `${first} ${last[0]}.` : first;
};
