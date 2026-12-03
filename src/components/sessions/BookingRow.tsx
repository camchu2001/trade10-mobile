import { router } from 'expo-router';

import { JoinButton } from '@/components/sessions/JoinButton';
import { getTeacher } from '@/data/teachers';
import type { Booking } from '@/data/types';
import { formatDayAndTime, formatShortDate } from '@/lib/dates';
import { getFirstName } from '@/lib/format';
import { ListRow } from '@/primitives/ListRow';
import { useDemoStore } from '@/store/demoStore';

// "with Lucía · Today, 4:30 PM" while upcoming; "You taught Sam · Nov 20 · You rated 5" once done.
const getSubtitle = (booking: Booking, personName: string): string => {
  const isUpcoming = booking.status === 'upcoming';
  const who =
    booking.role === 'teacher'
      ? `${isUpcoming ? 'You teach' : 'You taught'} ${personName}`
      : `with ${personName}`;
  const when = isUpcoming ? formatDayAndTime(booking.startsAt) : formatShortDate(booking.startsAt);
  const rated = booking.rating ? ` · You rated ${booking.rating}` : '';
  return `${who} · ${when}${rated}`;
};

// One of your sessions (Home, My Sessions). Upcoming ones have a Join button; a tap opens details.
export const BookingRow = ({ booking }: { booking: Booking }) => {
  const session = useDemoStore((state) =>
    state.sessions.find((item) => item.id === booking.sessionId),
  );
  const title = session?.title ?? 'Session';
  const person = getTeacher(booking.personId);
  const personName = person ? getFirstName(person.name) : 'your partner';
  const isUpcoming = booking.status === 'upcoming';

  return (
    <ListRow
      title={title}
      subtitle={getSubtitle(booking, personName)}
      leading={isUpcoming ? 'avatar' : 'none'}
      onPress={() => router.push({ pathname: '/booking/[id]', params: { id: booking.id } })}
      action={
        isUpcoming ? (
          <JoinButton bookingId={booking.id} size="sm" label="Join" sessionTitle={title} />
        ) : undefined
      }
    />
  );
};
