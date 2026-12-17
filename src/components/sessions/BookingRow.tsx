import { router } from 'expo-router';
import type { ReactElement } from 'react';

import { JoinButton } from '@/components/sessions/JoinButton';
import { TopicTile } from '@/components/sessions/TopicTile';
import { getTeacher } from '@/data/teachers';
import type { Booking } from '@/data/types';
import { timeLabelRefreshMs, useNow } from '@/hooks/useNow';
import { formatDay, formatDayAndTime, formatShortDate } from '@/lib/dates';
import { getFirstName } from '@/lib/format';
import { ListRow } from '@/primitives/ListRow';
import { Text } from '@/primitives/Text';
import { useDemoStore } from '@/store/demoStore';
import { getJoinTiming } from '@/store/selectors';

// "Today, 4:30 PM · with Lucía" while upcoming; "Nov 20 · You taught Sam · You rated 5" once done.
const getSubtitle = (booking: Booking, personName: string): string => {
  const isUpcoming = booking.status === 'upcoming';
  const who =
    booking.role === 'teacher'
      ? `${isUpcoming ? 'You teach' : 'You taught'} ${personName}`
      : `with ${personName}`;
  const when = isUpcoming ? formatDayAndTime(booking.startsAt) : formatShortDate(booking.startsAt);
  const rated = booking.rating ? ` · You rated ${booking.rating}` : '';
  return `${when} · ${who}${rated}`;
};

type BookingRowProps = { booking: Booking };

// One of your sessions (Home, My Sessions), with a tile in its skill's color. Upcoming ones show
// Join while it's open; otherwise their day, or "Ended". A tap opens details.
export const BookingRow = ({ booking }: BookingRowProps) => {
  const session = useDemoStore((state) =>
    state.sessions.find((item) => item.id === booking.sessionId),
  );
  const title = session?.title ?? 'Session';
  const person = getTeacher(booking.personId);
  const personName = person ? getFirstName(person.name) : 'your partner';
  const isUpcoming = booking.status === 'upcoming';
  const now = useNow(isUpcoming ? timeLabelRefreshMs : null);

  const getAction = (): ReactElement | undefined => {
    if (!isUpcoming) return undefined;
    const timing = getJoinTiming(booking, now);
    if (timing === 'open') {
      return <JoinButton bookingId={booking.id} size="sm" label="Join" sessionTitle={title} />;
    }
    return (
      <Text variant="body-small" weight="medium" className="text-muted-foreground">
        {timing === 'ended' ? 'Ended' : formatDay(booking.startsAt)}
      </Text>
    );
  };

  return (
    <ListRow
      title={title}
      subtitle={getSubtitle(booking, personName)}
      leading={isUpcoming && session ? <TopicTile topic={session.topic} /> : 'none'}
      onPress={() => router.push({ pathname: '/booking/[id]', params: { id: booking.id } })}
      action={getAction()}
    />
  );
};
