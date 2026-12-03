import { router, useLocalSearchParams } from 'expo-router';
import MessageCircle from 'lucide-react-native/icons/message-circle';
import Plus from 'lucide-react-native/icons/plus';
import { useState } from 'react';
import { View } from 'react-native';

import { RequestCard } from '@/components/community/RequestCard';
import { topics } from '@/data/sessions';
import { getPersonName, ME } from '@/data/teachers';
import type { Topic } from '@/data/types';
import { getFirstName } from '@/lib/format';
import { Button, ButtonIcon, ButtonText } from '@/primitives/Button';
import { Chip } from '@/primitives/Chip';
import { Dialog } from '@/primitives/Dialog';
import { EmptyState } from '@/primitives/EmptyState';
import { PageTitle } from '@/primitives/PageTitle';
import { Screen } from '@/primitives/Screen';
import { useDemoStore } from '@/store/demoStore';

// The picked topic lives in the link (?topic=Coding), so "Back to Community" after posting
// opens All, where the new request is at the top.
const Community = () => {
  const params = useLocalSearchParams<{ topic?: string }>();
  const topic = topics.find((item) => item === params.topic) ?? null;
  const requests = useDemoStore((state) => state.requests);
  const blockedIds = useDemoStore((state) => state.blockedIds);
  const offeredRequestIds = useDemoStore((state) => state.offeredRequestIds);
  const offerHelp = useDemoStore((state) => state.offerHelp);
  const [offerName, setOfferName] = useState('');
  const [isOfferOpen, setIsOfferOpen] = useState(false);

  const shownRequests = requests.filter(
    (request) => !blockedIds.includes(request.authorId) && (!topic || request.topic === topic),
  );

  const pickTopic = (value: Topic | null): void => router.setParams({ topic: value ?? '' });
  // A new request starts on the picked topic.
  const openNewRequest = (): void =>
    router.push({ pathname: '/request/new', params: topic ? { topic } : {} });

  // "Offer to help" has no screen in the wireframes: it shows "Offer sent" and marks the card.
  const sendOffer = (requestId: string, authorId: string): void => {
    offerHelp(requestId);
    setOfferName(getFirstName(getPersonName(authorId)));
    setIsOfferOpen(true);
  };

  return (
    <Screen>
      <PageTitle title="Community">
        <Button size="sm" onPress={openNewRequest}>
          <ButtonIcon as={Plus} />
          <ButtonText>New request</ButtonText>
        </Button>
      </PageTitle>
      <View className="flex-row flex-wrap gap-2">
        <Chip
          label="All"
          variant={topic === null ? 'selected' : 'outline'}
          ticksOnTap={topic !== null}
          onPress={() => pickTopic(null)}
        />
        {topics.map((item) => (
          <Chip
            key={item}
            label={item}
            variant={topic === item ? 'selected' : 'outline'}
            ticksOnTap={topic !== item}
            onPress={() => pickTopic(item)}
          />
        ))}
      </View>

      {shownRequests.map((request) => {
        const isOffered = offeredRequestIds.includes(request.id);
        return (
          <RequestCard key={request.id} request={request}>
            {request.authorId === ME ? null : (
              <Button
                variant="secondary"
                disabled={isOffered}
                onPress={() => sendOffer(request.id, request.authorId)}>
                <ButtonText>{isOffered ? 'Offer sent' : 'Offer to help'}</ButtonText>
              </Button>
            )}
          </RequestCard>
        );
      })}
      {shownRequests.length === 0 ? (
        <EmptyState
          icon={MessageCircle}
          title={topic ? `No ${topic} requests yet` : 'No requests yet'}
          message="Ask for help and teachers with this skill can offer a session.">
          <Button onPress={openNewRequest}>
            <ButtonText>New request</ButtonText>
          </Button>
        </EmptyState>
      ) : null}

      <Dialog
        visible={isOfferOpen}
        title="Offer sent"
        message={`${offerName} will see your offer and can book a time with you.`}
        onClose={() => setIsOfferOpen(false)}>
        <Button size="lg" onPress={() => setIsOfferOpen(false)}>
          <ButtonText>Done</ButtonText>
        </Button>
      </Dialog>
    </Screen>
  );
};

export default Community;
