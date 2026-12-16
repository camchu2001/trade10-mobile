import type { CommunityRequest, Length, LevelFilter } from '@/data/types';
import { getDayGroup } from '@/lib/dates';

export type FeedSort = 'newest' | 'oldest' | 'shortest';
export type FeedFilters = { sort: FeedSort; level: LevelFilter | null; length: Length | null };
type FeedGroup = { title: string; requests: CommunityRequest[] };

export const defaultFeedFilters: FeedFilters = { sort: 'newest', level: null, length: null };

export const sortLabels: Record<FeedSort, string> = {
  newest: 'Newest first',
  oldest: 'Oldest first',
  shortest: 'Shortest first',
};

export const formatRequestCount = (count: number): string =>
  count === 1 ? '1 request' : `${count} requests`;

// How many filters are on (not counting the sort), for the number on the filter button.
export const countFilters = (filters: FeedFilters): number =>
  Number(filters.level !== null) + Number(filters.length !== null);

const byNewest = (a: CommunityRequest, b: CommunityRequest): number =>
  b.postedAt.localeCompare(a.postedAt);

const sorters: Record<FeedSort, (a: CommunityRequest, b: CommunityRequest) => number> = {
  newest: byNewest,
  oldest: (a, b) => byNewest(b, a),
  shortest: (a, b) => a.length - b.length || byNewest(a, b),
};

// The requests that match the search words and filters, in the picked order.
export const getFeed = (
  requests: CommunityRequest[],
  filters: FeedFilters,
  query: string,
): CommunityRequest[] => {
  const words = query.trim().toLowerCase();
  return requests
    .filter(
      (request) =>
        (!filters.level || request.level === filters.level) &&
        (!filters.length || request.length === filters.length) &&
        [request.title, request.need, request.skill, request.topic, ...request.tags].some((text) =>
          text.toLowerCase().includes(words),
        ),
    )
    .sort(sorters[filters.sort]);
};

// Newest or oldest first: one group per day ("Today", "Yesterday", "Earlier").
// Shortest first: days don't fit, so one group named by the count.
export const groupFeed = (feed: CommunityRequest[], sort: FeedSort): FeedGroup[] => {
  if (sort === 'shortest') {
    return feed.length > 0 ? [{ title: formatRequestCount(feed.length), requests: feed }] : [];
  }
  const groups: FeedGroup[] = [];
  for (const request of feed) {
    const title = getDayGroup(request.postedAt);
    const last = groups.at(-1);
    if (last?.title === title) last.requests.push(request);
    else groups.push({ title, requests: [request] });
  }
  return groups;
};
