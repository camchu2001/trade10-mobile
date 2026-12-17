import { router, useLocalSearchParams } from 'expo-router';

import { GoneScreen } from '@/components/common/GoneScreen';
import { getTeacher } from '@/data/teachers';
import { formatDayAndTime } from '@/lib/dates';
import { getFirstName } from '@/lib/format';
import { Button, ButtonText } from '@/primitives/Button';
import { Card } from '@/primitives/Card';
import { Screen } from '@/primitives/Screen';
import { SuccessHeader } from '@/primitives/SuccessHeader';
import { Text } from '@/primitives/Text';
import { useDemoStore } from '@/store/demoStore';

const BookingConfirmed = () => {
  const { id } = useLocalSearchParams<{ id: string }>();
  const booking = useDemoStore((state) => state.bookings.find((item) => item.id === id));
  const session = useDemoStore((state) =>
    state.sessions.find((item) => item.id === booking?.sessionId),
  );
  const teacher = booking ? getTeacher(booking.personId) : undefined;

  if (!booking || !session || !teacher) {
    return <GoneScreen title="Booking" message="This booking isn't available" />;
  }

  const firstName = getFirstName(teacher.name);
  const hasNotes = Object.values(booking.notes).some((text) => text.trim() !== '');

  return (
    <Screen>
      <SuccessHeader
        title="You're booked!"
        topic={session.topic}
        message={
          hasNotes
            ? `${firstName} will see your notes before the call.`
            : `No notes added. You can add them from My Sessions before the call.`
        }
      />
      <Card className="mb-3 gap-1">
        <Text weight="semibold">{session.title}</Text>
        <Text variant="body-small" className="text-muted-foreground">
          with {teacher.name}
        </Text>
        <Text variant="body-small" className="text-muted-foreground">
          {formatDayAndTime(booking.startsAt)} · {booking.length} min · Live video
        </Text>
      </Card>
      <Button
        size="lg"
        onPress={() => router.dismissTo({ pathname: '/sessions', params: { tab: 'upcoming' } })}>
        <ButtonText>View in My Sessions</ButtonText>
      </Button>
      <Button variant="secondary" size="lg" onPress={() => router.dismissTo('/')}>
        <ButtonText>Back to Home</ButtonText>
      </Button>
    </Screen>
  );
};

export default BookingConfirmed;
