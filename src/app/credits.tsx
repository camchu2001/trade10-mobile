import Minus from 'lucide-react-native/icons/minus';
import Plus from 'lucide-react-native/icons/plus';
import { View } from 'react-native';

import { EmptyArt } from '@/components/common/EmptyArt';
import { getPersonName } from '@/data/teachers';
import { formatShortDate } from '@/lib/dates';
import { cn } from '@/lib/cn';
import { getFirstName } from '@/lib/format';
import { Card } from '@/primitives/Card';
import { EmptyState } from '@/primitives/EmptyState';
import { Header } from '@/primitives/Header';
import { Icon } from '@/primitives/Icon';
import { Screen } from '@/primitives/Screen';
import { Text } from '@/primitives/Text';
import { useDemoStore } from '@/store/demoStore';
import { getCreditTotals } from '@/store/selectors';

// Your balance and its history: every call you joined (taught = + in sage, learned = − in salmon).
const Credits = () => {
  const bookings = useDemoStore((state) => state.bookings);
  const sessions = useDemoStore((state) => state.sessions);
  const { earned, spent } = getCreditTotals(bookings);
  const history = bookings
    .filter((booking) => booking.joinedAt)
    .sort((a, b) => (b.joinedAt ?? '').localeCompare(a.joinedAt ?? ''));

  return (
    <Screen header={<Header title="Credits" />}>
      <Card variant="credits" className="gap-0">
        <Text variant="display">{earned - spent} min</Text>
        <Text variant="body-small">Available to spend</Text>
      </Card>
      <View className="flex-row gap-3">
        <Card className="flex-1 gap-0.5">
          <Text variant="label" className="text-muted-foreground">
            Earned
          </Text>
          <Text variant="subhead">+{earned} min</Text>
        </Card>
        <Card className="flex-1 gap-0.5">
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
        const person = getFirstName(getPersonName(booking.personId));
        return (
          <View
            key={booking.id}
            accessible
            className="flex-row items-center gap-3 border-b border-border pb-3">
            <View
              className={cn(
                'size-8 items-center justify-center rounded-full',
                isTaught ? 'bg-earned' : 'bg-spent',
              )}>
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
            <Text weight="semibold" className={isTaught ? 'text-success' : undefined}>
              {isTaught ? '+' : '−'}
              {booking.length} min
            </Text>
          </View>
        );
      })}
      {history.length === 0 ? (
        <EmptyState
          art={<EmptyArt kind="credits" />}
          title="No credit history yet"
          message="Minutes you teach and learn show up here after each call."
        />
      ) : null}
    </Screen>
  );
};

export default Credits;
