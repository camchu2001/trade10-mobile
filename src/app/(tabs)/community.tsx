import { router } from 'expo-router';
import MessageCircle from 'lucide-react-native/icons/message-circle';
import Plus from 'lucide-react-native/icons/plus';
import { useState } from 'react';
import { View } from 'react-native';

import { RequestCard } from '@/components/community/RequestCard';
import { topics } from '@/data/sessions';
import { getTeacher, ME } from '@/data/teachers';
import type { Topic } from '@/data/types';
import { getFirstName } from '@/lib/format';
import { Button, ButtonIcon, ButtonText } from '@/primitives/Button';
import { Chip } from '@/primitives/Chip';
import { Dialog } from '@/primitives/Dialog';
import { EmptyState } from '@/primitives/EmptyState';
import { PageTitle } from '@/primitives/PageTitle';
import { Screen } from '@/primitives/Screen';
import { useDemoStore } from '@/store/demoStore';

const openNewRequest = (): void => router.push('/request/new');

const Community = () => {
  const requests = useDemoStore((state) => state.requests);
  const blockedIds = useDemoStore((state) => state.blockedIds);
  const offeredRequestIds = useDemoStore((state) => state.offeredRequestIds);
  const offerHelp = useDemoStore((state) => state.offerHelp);
  const [topic, setTopic] = useState<Topic | null>(null);
  const [offerName, setOfferName] = useState('');
  const [isOfferOpen, setIsOfferOpen] = useState(false);

  const shownRequests = requests.filter(
    (request) => !blockedIds.includes(request.authorId) && (!topic || request.topic === topic),
  );

  // "Offer to help" has no screen in the wireframes: it shows "Offer sent" and marks the card.
  const sendOffer = (requestId: string, authorId: string): void => {
    offerHelp(requestId);
    setOfferName(getFirstName(getTeacher(authorId)?.name ?? ''));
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
          onPress={() => setTopic(null)}
        />
        {topics.map((item) => (
          <Chip
            key={item}
            label={item}
            variant={topic === item ? 'selected' : 'outline'}
            onPress={() => setTopic(item)}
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
