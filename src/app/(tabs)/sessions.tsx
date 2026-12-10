import { router, useLocalSearchParams } from 'expo-router';
import type { LucideIcon } from 'lucide-react-native';
import CalendarIcon from 'lucide-react-native/icons/calendar';
import CalendarX from 'lucide-react-native/icons/calendar-x';
import History from 'lucide-react-native/icons/history';
import List from 'lucide-react-native/icons/list';
import { useState } from 'react';
import { View } from 'react-native';

import { BookingRow } from '@/components/sessions/BookingRow';
import type { Booking } from '@/data/types';
import { formatLongDay, toDayKey, toStartOfDay } from '@/lib/dates';
import { getTopicColor } from '@/lib/topicColors';
import { Button, ButtonText } from '@/primitives/Button';
import { Calendar } from '@/primitives/Calendar';
import { Chip } from '@/primitives/Chip';
import { EmptyState } from '@/primitives/EmptyState';
import { PageTitle } from '@/primitives/PageTitle';
import { Screen } from '@/primitives/Screen';
import { SegmentedControl } from '@/primitives/SegmentedControl';
import { Text } from '@/primitives/Text';
import { useDemoStore } from '@/store/demoStore';

type SessionsView = 'list' | 'calendar';

const viewOptions: { value: SessionsView; label: string; icon: LucideIcon }[] = [
  { value: 'list', label: 'List view', icon: List },
  { value: 'calendar', label: 'Calendar view', icon: CalendarIcon },
];

const byStartTime = (a: Booking, b: Booking): number => a.startsAt.localeCompare(b.startsAt);

// Upcoming / Past and list / calendar live in the link (?tab=past&view=calendar),
// so other pages can open the right one.
const MySessions = () => {
  const params = useLocalSearchParams<{ tab?: string; view?: string }>();
  const tab = params.tab === 'past' ? 'past' : 'upcoming';
  const view: SessionsView = params.view === 'calendar' ? 'calendar' : 'list';
  const bookings = useDemoStore((state) => state.bookings);
  const sessions = useDemoStore((state) => state.sessions);
  const [selectedDay, setSelectedDay] = useState(() => toStartOfDay(new Date()));

  const upcoming = bookings.filter((booking) => booking.status === 'upcoming').sort(byStartTime);
  const past = bookings
    .filter((booking) => booking.status === 'done')
    .sort((a, b) => byStartTime(b, a));
  const dayBookings = bookings
    .filter((booking) => toDayKey(new Date(booking.startsAt)) === toDayKey(selectedDay))
    .sort(byStartTime);
  const isTodaySelected = toDayKey(selectedDay) === toDayKey(new Date());
  const shownList = tab === 'upcoming' ? upcoming : past;

  // A busy day's dot takes the skill color of that day's first session.
  const getDotColor = (day: Date): string | undefined => {
    const first = bookings
      .filter((booking) => toDayKey(new Date(booking.startsAt)) === toDayKey(day))
      .sort(byStartTime)[0];
    const session = sessions.find((item) => item.id === first?.sessionId);
    return session ? getTopicColor(session.topic) : undefined;
  };

  return (
    <Screen>
      <PageTitle title="My Sessions">
        <SegmentedControl
          size="sm"
          options={viewOptions}
          value={view}
          onChange={(value) => router.setParams({ view: value })}
        />
      </PageTitle>

      {view === 'list' ? (
        <>
          <View className="flex-row gap-2">
            <Chip
              label={`Upcoming (${upcoming.length})`}
              variant={tab === 'upcoming' ? 'selected' : 'outline'}
              ticksOnTap={tab !== 'upcoming'}
              onPress={() => router.setParams({ tab: 'upcoming' })}
            />
            <Chip
              label={`Past (${past.length})`}
              variant={tab === 'past' ? 'selected' : 'outline'}
              ticksOnTap={tab !== 'past'}
              onPress={() => router.setParams({ tab: 'past' })}
            />
          </View>
          {shownList.map((booking) => (
            <BookingRow key={booking.id} booking={booking} />
          ))}
          {shownList.length === 0 && tab === 'upcoming' ? (
            <EmptyState
              icon={CalendarX}
              title="No upcoming sessions"
              message="Sessions you book show up here.">
              <Button onPress={() => router.push('/search')}>
                <ButtonText>Find a session</ButtonText>
              </Button>
            </EmptyState>
          ) : null}
          {shownList.length === 0 && tab === 'past' ? (
            <EmptyState
              icon={History}
              title="No past sessions yet"
              message="Sessions you finish show up here, with your rating."
            />
          ) : null}
        </>
      ) : (
        <>
          <Calendar
            selectedDay={selectedDay}
            onSelect={setSelectedDay}
            busyDays={bookings.map((booking) => new Date(booking.startsAt))}
            getDotColor={getDotColor}
            busyLabel="has a session">
            <Text variant="label" className="px-1 text-muted-foreground">
              Dots mark days with a session
            </Text>
          </Calendar>
          <Text variant="subhead" className="mt-3">
            {isTodaySelected ? `Today · ${formatLongDay(selectedDay)}` : formatLongDay(selectedDay)}
          </Text>
          {dayBookings.map((booking) => (
            <BookingRow key={booking.id} booking={booking} />
          ))}
          {dayBookings.length === 0 ? (
            <Text className="text-muted-foreground">No sessions this day.</Text>
          ) : null}
        </>
      )}
    </Screen>
  );
};

export default MySessions;
