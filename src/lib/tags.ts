import { suggestedTags } from '@/data/tags';
import type { Topic } from '@/data/types';

type TagResult = { tag: string; fixedFrom?: string } | { takenTag: string } | null;

const knownTags = Object.values(suggestedTags).flat();
const suggestionLimit = 4;
const topics = Object.keys(suggestedTags) as Topic[];

const toKey = (text: string): string => text.trim().replace(/\s+/g, ' ').toLowerCase();

const findTag = (tags: string[], text: string): string | undefined =>
  tags.find((tag) => toKey(tag) === toKey(text));

// How many typos apart two words are: a letter added, removed, changed or two swapped.
const countTypos = (a: string, b: string): number => {
  const rows = Array.from({ length: a.length + 1 }, (_, i) =>
    Array.from({ length: b.length + 1 }, (_, j) => (i === 0 ? j : j === 0 ? i : 0)),
  );
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const change = a[i - 1] === b[j - 1] ? 0 : 1;
      rows[i][j] = Math.min(rows[i - 1][j] + 1, rows[i][j - 1] + 1, rows[i - 1][j - 1] + change);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        rows[i][j] = Math.min(rows[i][j], rows[i - 2][j - 2] + 1);
      }
    }
  }
  return rows[a.length][b.length];
};

// Short words need an exact match; longer ones allow 1 or 2 typos.
const getTypoLimit = (key: string): number => (key.length <= 3 ? 0 : key.length <= 7 ? 1 : 2);

// The known tag closest to what was typed, if it's only a typo or two away.
const findClosestTag = (key: string): string | null => {
  let closest: string | null = null;
  let fewest = getTypoLimit(key) + 1;
  for (const tag of knownTags) {
    const typos = countTypos(key, tag.toLowerCase());
    if (typos < fewest) {
      closest = tag;
      fewest = typos;
    }
  }
  return closest;
};

// Known tags that start with, contain or are a typo away from what's typed, best first.
export const getTagSuggestions = (text: string, added: string[]): string[] => {
  const key = toKey(text);
  if (!key) return [];
  const getRank = (tag: string): number => {
    const name = tag.toLowerCase();
    if (name.startsWith(key)) return 0;
    if (name.split(' ').some((word) => word.startsWith(key))) return 1;
    if (name.includes(key)) return 2;
    const typos = Math.min(countTypos(key, name), countTypos(key, name.slice(0, key.length)));
    return typos <= getTypoLimit(key) ? 3 : -1;
  };
  return knownTags
    .filter((tag) => !findTag(added, tag))
    .map((tag) => ({ tag, rank: getRank(tag) }))
    .filter((item) => item.rank >= 0)
    .sort((a, b) => a.rank - b.rank)
    .slice(0, suggestionLimit)
    .map((item) => item.tag);
};

// Turns typed text into a tag: known tags get their usual spelling, typos are fixed
// ("pyhton" → Python), and a tag already added comes back as `takenTag`.
export const readTag = (text: string, added: string[]): TagResult => {
  const typed = text.trim().replace(/\s+/g, ' ');
  if (!typed) return null;
  const known = findTag(knownTags, typed);
  const closest = known ? null : findClosestTag(toKey(typed));
  const tag = known ?? closest ?? typed;
  const taken = findTag(added, typed) ?? findTag(added, tag);
  if (taken) return { takenTag: taken };
  return closest ? { tag, fixedFrom: typed } : { tag };
};

// The skill of the first tag that belongs to one (Guitar → Music), else null.
export const getTagTopic = (tags: string[]): Topic | null => {
  for (const tag of tags) {
    const topic = topics.find((item) => findTag(suggestedTags[item], tag));
    if (topic) return topic;
  }
  return null;
};
