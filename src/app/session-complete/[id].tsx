import { router, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';

import { GoneScreen } from '@/components/common/GoneScreen';
import { getTeacher } from '@/data/teachers';
import { useHasOpened } from '@/hooks/useHasOpened';
import { getFirstName } from '@/lib/format';
import { Button, ButtonText } from '@/primitives/Button';
import { TextArea } from '@/primitives/Input';
import { Screen } from '@/primitives/Screen';
import { StarRating } from '@/primitives/StarRating';
import { SuccessHeader } from '@/primitives/SuccessHeader';
import { Text } from '@/primitives/Text';
import { useDemoStore } from '@/store/demoStore';

// Lands on My Sessions' Past list, where the session now shows.
const openPast = (): void => router.dismissTo({ pathname: '/sessions', params: { tab: 'past' } });

const SessionComplete = () => {
  const { id } = useLocalSearchParams<{ id: string }>();
  const booking = useDemoStore((state) => state.bookings.find((item) => item.id === id));
  const session = useDemoStore((state) =>
    state.sessions.find((item) => item.id === booking?.sessionId),
  );
  const rateSession = useDemoStore((state) => state.rateSession);
  const [rating, setRating] = useState(0);
  const [review, setReview] = useState('');
  const hasOpened = useHasOpened();
  const person = booking ? getTeacher(booking.personId) : undefined;

  if (!booking || !session || !person) {
    return <GoneScreen title="Session complete" message="This session isn't available" />;
  }

  const firstName = getFirstName(person.name);
  const submit = (): void => {
    if (rating > 0 || review.trim()) rateSession(booking.id, rating, review.trim());
    openPast();
  };

  return (
    <Screen>
      {/* Stays white while this page fades in over the dark call. */}
      {hasOpened ? null : <StatusBar style="light" />}
      <SuccessHeader
        title="Session complete"
        topic={session.topic}
        message={`${booking.length} minutes with ${firstName} · ${session.title}`}
      />
      <Text weight="semibold" className="mt-2 text-center">
        How was it?
      </Text>
      <StarRating value={rating} onChange={setRating} className="self-center" />
      <TextArea
        label={`Feedback for ${firstName}`}
        placeholder="What helped? What could be better?"
        value={review}
        onChangeText={setReview}
      />
      <Button size="lg" className="mt-2" onPress={submit}>
        <ButtonText>Submit</ButtonText>
      </Button>
      <Button variant="secondary" size="lg" onPress={openPast}>
        <ButtonText>Skip</ButtonText>
      </Button>
    </Screen>
  );
};

export default SessionComplete;
