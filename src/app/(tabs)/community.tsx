import { router, useLocalSearchParams } from 'expo-router';
import Check from 'lucide-react-native/icons/check';
import MessageCircle from 'lucide-react-native/icons/message-circle';
import Plus from 'lucide-react-native/icons/plus';
import SearchX from 'lucide-react-native/icons/search-x';
import SlidersHorizontal from 'lucide-react-native/icons/sliders-horizontal';
import { type ReactElement, useState } from 'react';
import { ScrollView, View } from 'react-native';

import { FeedFilterSheet } from '@/components/community/FeedFilterSheet';
import { RequestCard } from '@/components/community/RequestCard';
import { topics } from '@/data/sessions';
import { getPersonName, ME } from '@/data/teachers';
import type { CommunityRequest, Topic } from '@/data/types';
import { getFirstName } from '@/lib/format';
import {
  countFilters,
  formatRequestCount,
  defaultFeedFilters,
  type FeedFilters,
  getFeed,
  groupFeed,
  sortLabels,
} from '@/lib/requestFeed';
import { getTopicColor } from '@/lib/topicColors';
import { Button, ButtonText } from '@/primitives/Button';
import { Chip } from '@/primitives/Chip';
import { Dialog } from '@/primitives/Dialog';
import { EmptyState } from '@/primitives/EmptyState';
import { FloatingButton } from '@/primitives/FloatingButton';
import { PageTitle } from '@/primitives/PageTitle';
import { Screen } from '@/primitives/Screen';
import { SearchBar } from '@/primitives/SearchBar';
import { Text } from '@/primitives/Text';
import { useDemoStore } from '@/store/demoStore';

// How far you scroll before New request shrinks to just +.
const scrollGap = 40;

// A feed of learners' requests: search, skill chips, then requests grouped by day.
// The picked chip lives in the link (?topic=Coding, ?show=mine for Yours), so "Back to
// Community" after posting opens All, where the new request is at the top.
const Community = () => {
  const params = useLocalSearchParams<{ topic?: string; show?: string }>();
  const topic = topics.find((item) => item === params.topic) ?? null;
  const isMineOnly = params.show === 'mine';
  const requests = useDemoStore((state) => state.requests);
  const blockedIds = useDemoStore((state) => state.blockedIds);
  const offeredRequestIds = useDemoStore((state) => state.offeredRequestIds);
  const offerHelp = useDemoStore((state) => state.offerHelp);
  const withdrawOffer = useDemoStore((state) => state.withdrawOffer);
  const closeRequest = useDemoStore((state) => state.closeRequest);
  const [query, setQuery] = useState('');
  const [filters, setFilters] = useState<FeedFilters>(defaultFeedFilters);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isAtTop, setIsAtTop] = useState(true);
  const [offerName, setOfferName] = useState('');
  const [isOfferOpen, setIsOfferOpen] = useState(false);
  // Kept after the pop-up closes, so its words don't go blank while it fades out.
  const [requestToWithdraw, setRequestToWithdraw] = useState<CommunityRequest | null>(null);
  const [isWithdrawOpen, setIsWithdrawOpen] = useState(false);
  const [requestToClose, setRequestToClose] = useState<CommunityRequest | null>(null);
  const [isCloseOpen, setIsCloseOpen] = useState(false);

  // A new request clears the search and filters, so it can't be hidden by them.
  const [requestCount, setRequestCount] = useState(requests.length);
  if (requests.length !== requestCount) {
    setRequestCount(requests.length);
    if (requests.length > requestCount) {
      setQuery('');
      setFilters(defaultFeedFilters);
    }
  }

  const topicRequests = requests.filter(
    (request) =>
      !blockedIds.includes(request.authorId) &&
      (!topic || request.topic === topic) &&
      (!isMineOnly || request.authorId === ME),
  );
  const feed = getFeed(topicRequests, filters, query);
  const [firstGroup, ...laterGroups] = groupFeed(feed, filters.sort);
  const filterCount = countFilters(filters);

  const pickTopic = (value: Topic | null): void =>
    router.setParams({ topic: value ?? '', show: '' });
  const pickMine = (): void => router.setParams({ topic: '', show: 'mine' });
  // A new request starts on the picked topic.
  const openNewRequest = (): void =>
    router.push({ pathname: '/request/new', params: topic ? { topic } : {} });
  const clearSearch = (): void => {
    setQuery('');
    setFilters(defaultFeedFilters);
  };

  // "Offer to help" has no screen in the wireframes: it shows "Offer sent" and marks the card.
  const sendOffer = (requestId: string, authorId: string): void => {
    offerHelp(requestId);
    setOfferName(getFirstName(getPersonName(authorId)));
    setIsOfferOpen(true);
  };
  // A tap on "Offer sent" asks before taking the offer back.
  const askWithdraw = (request: CommunityRequest): void => {
    setRequestToWithdraw(request);
    setIsWithdrawOpen(true);
  };
  const withdraw = (): void => {
    if (requestToWithdraw) withdrawOffer(requestToWithdraw.id);
    setIsWithdrawOpen(false);
  };
  // Your own request: Close asks first, then takes it off Community.
  const askClose = (request: CommunityRequest): void => {
    setRequestToClose(request);
    setIsCloseOpen(true);
  };
  const close = (): void => {
    if (requestToClose) closeRequest(requestToClose.id);
    setIsCloseOpen(false);
  };

  const renderCard = (request: CommunityRequest): ReactElement => (
    <RequestCard key={request.id} request={request}>
      {request.authorId === ME ? (
        <View className="flex-row gap-2">
          <Button
            variant="secondary"
            size="compact"
            accessibilityLabel={`Edit request: ${request.title}`}
            onPress={() =>
              router.push({ pathname: '/request/edit/[id]', params: { id: request.id } })
            }>
            <ButtonText>Edit</ButtonText>
          </Button>
          <Button
            variant="destructive-outline"
            size="compact"
            accessibilityLabel={`Close request: ${request.title}`}
            onPress={() => askClose(request)}>
            <ButtonText>Close request</ButtonText>
          </Button>
        </View>
      ) : offeredRequestIds.includes(request.id) ? (
        <Chip
          variant="success"
          shape="square"
          icon={Check}
          label="Offer sent"
          accessibilityLabel="Offer sent. Withdraw offer"
          onPress={() => askWithdraw(request)}
          className="self-start"
        />
      ) : (
        <Button
          size="compact"
          className="self-start"
          onPress={() => sendOffer(request.id, request.authorId)}>
          <ButtonText>Offer to help</ButtonText>
        </Button>
      )}
    </RequestCard>
  );

  return (
    <Screen
      onScroll={(offsetY) => setIsAtTop(offsetY < scrollGap)}
      floating={
        <FloatingButton
          icon={Plus}
          label="New request"
          isExpanded={isAtTop}
          onPress={openNewRequest}
        />
      }>
      <PageTitle title="Community" />
      <SearchBar value={query} onChangeText={setQuery} placeholder="Search requests" />
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        className="-mx-5 grow-0"
        contentContainerClassName="gap-2 px-5">
        <Chip
          label="All"
          variant={topic === null && !isMineOnly ? 'selected' : 'outline'}
          ticksOnTap={topic !== null || isMineOnly}
          onPress={() => pickTopic(null)}
        />
        <Chip
          label="Yours"
          variant={isMineOnly ? 'selected' : 'outline'}
          ticksOnTap={!isMineOnly}
          onPress={pickMine}
        />
        {topics.map((item) => (
          <Chip
            key={item}
            label={item}
            dotClassName={getTopicColor(item)}
            variant={topic === item ? 'selected' : 'outline'}
            ticksOnTap={topic !== item}
            onPress={() => pickTopic(item)}
          />
        ))}
      </ScrollView>

      {topicRequests.length > 0 ? (
        <>
          <View className="mt-1 flex-row items-center justify-between">
            <Text variant="body-small" weight="semibold" className="text-muted-foreground">
              {firstGroup?.title ?? formatRequestCount(0)}
            </Text>
            <View>
              <Chip
                shape="square"
                icon={SlidersHorizontal}
                label={sortLabels[filters.sort]}
                accessibilityLabel={`Sort and filter, ${sortLabels[filters.sort]}${filterCount > 0 ? `, ${filterCount} on` : ''}`}
                onPress={() => setIsFilterOpen(true)}
              />
              {filterCount > 0 ? (
                <View className="pointer-events-none absolute -right-1.5 -top-1.5 size-4 items-center justify-center rounded-full bg-primary">
                  <Text variant="label" className="text-primary-foreground">
                    {filterCount}
                  </Text>
                </View>
              ) : null}
            </View>
          </View>
          {firstGroup?.requests.map(renderCard)}
          {laterGroups.map((group) => (
            <View key={group.title} className="gap-3">
              <Text variant="body-small" weight="semibold" className="mt-2 text-muted-foreground">
                {group.title}
              </Text>
              {group.requests.map(renderCard)}
            </View>
          ))}
          {feed.length === 0 ? (
            <EmptyState
              icon={SearchX}
              title="No requests match"
              message="Try other words or filters.">
              <Button variant="secondary" onPress={clearSearch}>
                <ButtonText>Clear search and filters</ButtonText>
              </Button>
            </EmptyState>
          ) : null}
        </>
      ) : (
        <EmptyState
          icon={MessageCircle}
          title={
            isMineOnly
              ? "You haven't posted a request"
              : topic
                ? `No ${topic} requests yet`
                : 'No requests yet'
          }
          message="Ask for help and teachers with this skill can offer a session.">
          <Button onPress={openNewRequest}>
            <ButtonText>New request</ButtonText>
          </Button>
        </EmptyState>
      )}

      <FeedFilterSheet
        visible={isFilterOpen}
        filters={filters}
        onChange={setFilters}
        resultCount={feed.length}
        onClose={() => setIsFilterOpen(false)}
      />
      <Dialog
        visible={isOfferOpen}
        title="Offer sent"
        message={`${offerName} will see your offer and can book a time with you.`}
        onClose={() => setIsOfferOpen(false)}>
        <Button size="lg" onPress={() => setIsOfferOpen(false)}>
          <ButtonText>Done</ButtonText>
        </Button>
      </Dialog>
      <Dialog
        visible={isWithdrawOpen}
        title="Withdraw your offer?"
        message={`${requestToWithdraw ? getFirstName(getPersonName(requestToWithdraw.authorId)) : ''} won't see your offer anymore. You can offer again later.`}
        onClose={() => setIsWithdrawOpen(false)}>
        <Button size="lg" onPress={() => setIsWithdrawOpen(false)}>
          <ButtonText>Keep offer</ButtonText>
        </Button>
        <Button variant="destructive-outline" size="lg" onPress={withdraw}>
          <ButtonText>Withdraw offer</ButtonText>
        </Button>
      </Dialog>
      <Dialog
        visible={isCloseOpen}
        title="Close this request?"
        message={`“${requestToClose?.title ?? 'Your request'}” comes off Community, and teachers can't offer to help anymore. You can post a new one anytime.`}
        onClose={() => setIsCloseOpen(false)}>
        <Button size="lg" onPress={() => setIsCloseOpen(false)}>
          <ButtonText>Keep request</ButtonText>
        </Button>
        <Button variant="destructive-outline" size="lg" onPress={close}>
          <ButtonText>Close request</ButtonText>
        </Button>
      </Dialog>
    </Screen>
  );
};

export default Community;
