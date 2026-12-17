import { router, useLocalSearchParams } from 'expo-router';
import Check from 'lucide-react-native/icons/check';
import { useState } from 'react';
import { View } from 'react-native';

import { GoneScreen } from '@/components/common/GoneScreen';
import { PersonRow } from '@/components/people/PersonRow';
import { TagList } from '@/components/people/TagList';
import { JoinButton } from '@/components/sessions/JoinButton';
import { Rating } from '@/components/sessions/Rating';
import { TopicBanner } from '@/components/sessions/TopicBanner';
import { getTeacher } from '@/data/teachers';
import { timeLabelRefreshMs, useNow } from '@/hooks/useNow';
import { formatDayAndTime, formatShortDate } from '@/lib/dates';
import { getFirstName } from '@/lib/format';
import { Button, ButtonText } from '@/primitives/Button';
import { Card } from '@/primitives/Card';
import { Chip } from '@/primitives/Chip';
import { Dialog } from '@/primitives/Dialog';
import { Header } from '@/primitives/Header';
import { Screen } from '@/primitives/Screen';
import { Text } from '@/primitives/Text';
import { showToast } from '@/primitives/Toast';
import { useDemoStore } from '@/store/demoStore';
import { getEndedNote, getJoinTiming, joinOpensLabel } from '@/store/selectors';

// Booked session details: your notes (editable until the call), Join and Cancel. Before Join
// opens, its turned-off button says when. A past session shows read-only.
const BookedSessionDetails = () => {
  const { id } = useLocalSearchParams<{ id: string }>();
  const booking = useDemoStore((state) => state.bookings.find((item) => item.id === id));
  const session = useDemoStore((state) =>
    state.sessions.find((item) => item.id === booking?.sessionId),
  );
  const cancelBooking = useDemoStore((state) => state.cancelBooking);
  const [isCancelOpen, setIsCancelOpen] = useState(false);
  const [isLeaving, setIsLeaving] = useState(false);
  const now = useNow(booking?.status === 'upcoming' ? timeLabelRefreshMs : null);
  const person = booking ? getTeacher(booking.personId) : undefined;

  if (!booking || booking.status === 'canceled' || !session || !person) {
    return (
      <GoneScreen
        title="Session details"
        message="This session isn't available"
        isLeaving={isLeaving}
      />
    );
  }

  const firstName = getFirstName(person.name);
  const isUpcoming = booking.status === 'upcoming';
  const timing = getJoinTiming(booking, now);
  const canEditNotes =
    isUpcoming && booking.role === 'learner' && !booking.joinedAt && timing !== 'ended';
  const when = formatDayAndTime(booking.startsAt);
  const notes = [
    { label: 'Practicing', text: booking.notes.practicing },
    { label: 'Need help with', text: booking.notes.needHelp },
    { label: 'Feedback on', text: booking.notes.feedback },
  ].filter((note) => note.text.trim() !== '');
  const status = isUpcoming
    ? `Booked · ${when}`
    : `Done · ${formatShortDate(booking.startsAt)}${booking.rating ? ` · You rated ${booking.rating}` : ''}`;

  const cancel = (): void => {
    setIsLeaving(true);
    setIsCancelOpen(false);
    cancelBooking(booking.id);
    showToast(`Booking canceled: ${session.title}`);
    router.back();
  };

  return (
    <Screen header={<Header title="Session details" />}>
      <TopicBanner topic={session.topic} />
      <Chip
        variant={isUpcoming ? 'success' : 'muted'}
        icon={Check}
        label={status}
        className="self-start"
      />
      <Text variant="title" className="mt-2">
        {session.title}
      </Text>
      <PersonRow
        personId={person.id}
        name={person.name}
        onPress={() => router.push({ pathname: '/teacher/[id]', params: { id: person.id } })}>
        <Rating rating={session.rating} reviewCount={session.reviewCount} />
      </PersonRow>
      <TagList tags={[`${booking.length} min`, 'Live 1-on-1 video', session.level]} />

      <Card className="mt-2 gap-3">
        <View className="flex-row items-center justify-between gap-2">
          <Text weight="semibold" className="flex-1">
            {booking.role === 'learner' ? `Your notes for ${firstName}` : `Notes from ${firstName}`}
          </Text>
          {canEditNotes ? (
            <Button
              variant="ghost"
              size="sm"
              onPress={() =>
                router.push({ pathname: '/booking/notes/[id]', params: { id: booking.id } })
              }>
              <ButtonText>{notes.length === 0 ? 'Add notes' : 'Edit'}</ButtonText>
            </Button>
          ) : null}
        </View>
        {notes.map((note) => (
          <View key={note.label}>
            <Text variant="label" className="text-muted-foreground">
              {note.label}
            </Text>
            <Text>{note.text}</Text>
          </View>
        ))}
        {notes.length === 0 ? (
          <Text variant="body-small" className="text-muted-foreground">
            No notes added.
          </Text>
        ) : null}
      </Card>

      {isUpcoming ? (
        <View className="mt-3 gap-3">
          {timing === 'open' ? (
            <JoinButton
              bookingId={booking.id}
              size="lg"
              label="Join video call"
              sessionTitle={session.title}
            />
          ) : timing === 'early' ? (
            <Button size="lg" disabled>
              <ButtonText>{joinOpensLabel}</ButtonText>
            </Button>
          ) : (
            <Text className="text-center text-muted-foreground">{getEndedNote(booking)}</Text>
          )}
          {booking.joinedAt || timing === 'ended' ? null : (
            <Button variant="destructive-outline" size="lg" onPress={() => setIsCancelOpen(true)}>
              <ButtonText>Cancel booking</ButtonText>
            </Button>
          )}
        </View>
      ) : null}

      <Dialog
        visible={isCancelOpen}
        title="Cancel this booking?"
        message={`${session.title} with ${firstName} · ${when}. ${firstName} will be told that you canceled. Your ${booking.length} min come back to your credit.`}
        onClose={() => setIsCancelOpen(false)}>
        <Button size="lg" onPress={() => setIsCancelOpen(false)}>
          <ButtonText>Keep booking</ButtonText>
        </Button>
        <Button variant="destructive-outline" size="lg" onPress={cancel}>
          <ButtonText>Cancel booking</ButtonText>
        </Button>
      </Dialog>
    </Screen>
  );
};

export default BookedSessionDetails;
