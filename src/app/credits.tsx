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
import { type CreditLine, getCreditLines, getCreditTotals } from '@/store/selectors';

const getLineLabel = (line: CreditLine): string => {
  if (line.kind === 'taught') return 'Taught';
  if (line.kind === 'booked') return 'Booked';
  return line.booking.status === 'canceled' ? 'Refund: canceled' : 'Refund: missed';
};

// Your balance and its history: + for teaching and refunds (sage), − for booking (salmon).
const Credits = () => {
  const bookings = useDemoStore((state) => state.bookings);
  const sessions = useDemoStore((state) => state.sessions);
  const { earned, spent } = getCreditTotals(bookings);
  const history = getCreditLines(bookings);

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
        Teach to earn, learn to spend. Booking takes the minutes; if you cancel or miss the call,
        you get them back.
      </Text>

      <Text variant="subhead" className="mt-3">
        History
      </Text>
      {history.map((line) => {
        const { booking } = line;
        const isPlus = line.minutes > 0;
        const title = sessions.find((session) => session.id === booking.sessionId)?.title ?? '';
        const person = getFirstName(getPersonName(booking.personId));
        return (
          <View
            key={line.id}
            accessible
            className="flex-row items-center gap-3 border-b border-border pb-3">
            <View
              className={cn(
                'size-8 items-center justify-center rounded-full',
                isPlus ? 'bg-earned' : 'bg-spent',
              )}>
              <Icon as={isPlus ? Plus : Minus} size="sm" />
            </View>
            <View className="flex-1">
              <Text weight="medium">
                {getLineLabel(line)} {title}
              </Text>
              <Text variant="body-small" className="text-muted-foreground">
                {line.kind === 'taught' ? 'to' : 'with'} {person} · {formatShortDate(line.at)}
              </Text>
            </View>
            <Text weight="semibold" className={isPlus ? 'text-success' : undefined}>
              {isPlus ? '+' : '−'}
              {booking.length} min
            </Text>
          </View>
        );
      })}
      {history.length === 0 ? (
        <EmptyState
          art={<EmptyArt kind="credits" />}
          title="No credit history yet"
          message="Minutes you earn and spend show up here."
        />
      ) : null}
    </Screen>
  );
};

export default Credits;
