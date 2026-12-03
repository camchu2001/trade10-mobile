import History from 'lucide-react-native/icons/history';
import Minus from 'lucide-react-native/icons/minus';
import Plus from 'lucide-react-native/icons/plus';
import { View } from 'react-native';

import { getTeacher } from '@/data/teachers';
import { formatShortDate } from '@/lib/dates';
import { getFirstName } from '@/lib/format';
import { Card } from '@/primitives/Card';
import { EmptyState } from '@/primitives/EmptyState';
import { Header } from '@/primitives/Header';
import { Icon } from '@/primitives/Icon';
import { Screen } from '@/primitives/Screen';
import { Text } from '@/primitives/Text';
import { useDemoStore } from '@/store/demoStore';
import { getCreditTotals } from '@/store/selectors';

// Your balance and its history: every call you joined (taught = +, learned = −).
const Credits = () => {
  const bookings = useDemoStore((state) => state.bookings);
  const sessions = useDemoStore((state) => state.sessions);
  const { earned, spent } = getCreditTotals(bookings);
  const history = bookings
    .filter((booking) => booking.joinedAt)
    .sort((a, b) => (b.joinedAt ?? '').localeCompare(a.joinedAt ?? ''));

  return (
    <Screen header={<Header title="Credits" />}>
      <View>
        <Text variant="display">{earned - spent} min</Text>
        <Text variant="body-small" className="text-muted-foreground">
          Available to spend
        </Text>
      </View>
      <View className="flex-row gap-3">
        <Card variant="muted" className="flex-1 gap-0.5">
          <Text variant="label" className="text-muted-foreground">
            Earned
          </Text>
          <Text variant="subhead">+{earned} min</Text>
        </Card>
        <Card variant="muted" className="flex-1 gap-0.5">
          <Text variant="label" className="text-muted-foreground">
            Spent
          </Text>
          <Text variant="subhead">−{spent} min</Text>
        </Card>
      </View>
      <Text variant="body-small" className="text-muted-foreground">
        Teach to earn, learn to spend. Sessions are 15, 30 or 45 min, and the minutes move when you
        join the call.
      </Text>

      <Text variant="subhead" className="mt-3">
        History
      </Text>
      {history.map((booking) => {
        const isTaught = booking.role === 'teacher';
        const title = sessions.find((session) => session.id === booking.sessionId)?.title ?? '';
        const person = getFirstName(getTeacher(booking.personId)?.name ?? '');
        return (
          <View
            key={booking.id}
            accessible
            className="flex-row items-center gap-3 border-b border-border pb-3">
            <View className="size-8 items-center justify-center rounded-full bg-muted">
              <Icon as={isTaught ? Plus : Minus} size="sm" />
            </View>
            <View className="flex-1">
              <Text weight="medium">
                {isTaught ? 'Taught' : 'Learned'} {title}
              </Text>
              <Text variant="body-small" className="text-muted-foreground">
                {isTaught ? 'to' : 'with'} {person} · {formatShortDate(booking.startsAt)}
              </Text>
            </View>
            <Text weight="semibold">
              {isTaught ? '+' : '−'}
              {booking.length} min
            </Text>
          </View>
        );
      })}
      {history.length === 0 ? (
        <EmptyState
          icon={History}
          title="No credit history yet"
          message="Minutes you teach and learn show up here after each call."
        />
      ) : null}
    </Screen>
  );
};

export default Credits;
