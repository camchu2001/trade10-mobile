import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import { GoneScreen } from '@/components/common/GoneScreen';
import { CostSummary } from '@/components/credits/CostSummary';
import { PersonAvatar } from '@/components/people/PersonAvatar';
import { BookingNotesFields } from '@/components/sessions/BookingNotesFields';
import { getTeacher } from '@/data/teachers';
import type { BookingNotes, Length } from '@/data/types';
import { formatDayAndTime, formatDayChip, formatTime, formatWhen, toDayKey } from '@/lib/dates';
import { formatLengths, getFirstName } from '@/lib/format';
import { Button, ButtonText } from '@/primitives/Button';
import { Card } from '@/primitives/Card';
import { Chip } from '@/primitives/Chip';
import { Header } from '@/primitives/Header';
import { Screen } from '@/primitives/Screen';
import { Text } from '@/primitives/Text';
import { useDemoStore } from '@/store/demoStore';
import {
  getBalance,
  getBookingProblem,
  getClashProblem,
  getNextFreeTime,
  getOpenTimes,
} from '@/store/selectors';

const shownDayCount = 5;

const toKey = (iso: string): string => toDayKey(new Date(iso));

const BookSession = () => {
  const { id, time } = useLocalSearchParams<{ id: string; time?: string }>();
  const session = useDemoStore((state) => state.sessions.find((item) => item.id === id));
  const allBookings = useDemoStore((state) => state.bookings);
  const blockedIds = useDemoStore((state) => state.blockedIds);
  const bookSession = useDemoStore((state) => state.bookSession);
  const teacher = session ? getTeacher(session.teacherId) : undefined;
  const [pickedLength, setPickedLength] = useState<Length | null>(null);
  const [pickedDay, setPickedDay] = useState<string | null>(null);
  // Starts on the time you tapped, else the teacher's first open time that doesn't overlap your
  // sessions; you can change it.
  const [startsAt, setStartsAt] = useState<string | null>(
    () =>
      time ??
      (session && teacher
        ? (getOpenTimes(teacher, allBookings).find(
            (item) => !getClashProblem(item, session.lengths[0], allBookings),
          ) ?? null)
        : null),
  );
  const [notes, setNotes] = useState<BookingNotes>({ practicing: '', needHelp: '', feedback: '' });
  const [bookedId, setBookedId] = useState<string | null>(null);
  // The booking made here is left out, so the page doesn't change while it closes.
  const bookings = allBookings.filter((booking) => booking.id !== bookedId);

  if (!session || !teacher || blockedIds.includes(teacher.id)) {
    return <GoneScreen title="Book a session" message="This session can't be booked" />;
  }

  const length = pickedLength ?? session.lengths[0];
  const firstName = getFirstName(teacher.name);
  const openTimes = getOpenTimes(teacher, bookings);
  // The first open time of each day, for the day chips (open times come in date order):
  // the first five days, plus the day of a time picked on the Teacher calendar.
  const dayStarts = openTimes
    .filter((item, index) => index === 0 || toKey(item) !== toKey(openTimes[index - 1]))
    .filter(
      (item, index) =>
        index < shownDayCount || (startsAt !== null && toKey(item) === toKey(startsAt)),
    );
  // With no open times there's no time step, so the notes step moves up to 3.
  const hasOpenTimes = dayStarts.length > 0;
  const firstDay = hasOpenTimes ? toKey(dayStarts[0]) : null;
  const shownDay = pickedDay ?? (startsAt ? toKey(startsAt) : firstDay);
  const dayTimes = openTimes.filter((item) => toKey(item) === shownDay);
  const isTimeOpen = startsAt !== null && openTimes.includes(startsAt);
  const bookingProblem = getBookingProblem(session, length, bookings, blockedIds);
  const clashProblem = startsAt && isTimeOpen ? getClashProblem(startsAt, length, bookings) : null;
  const problem = bookingProblem ?? (isTimeOpen ? clashProblem : 'Pick a time to continue.');
  // Another time only fixes a clash, so only then is the next free one offered.
  const nextFreeTime =
    startsAt && clashProblem && !bookingProblem
      ? getNextFreeTime(openTimes, startsAt, length, bookings)
      : null;

  // A new day clears the picked time; tapping the day already shown changes nothing.
  const pickDay = (key: string): void => {
    if (key === shownDay) return;
    setPickedDay(key);
    setStartsAt(null);
  };
  const pickNextFreeTime = (): void => {
    if (!nextFreeTime) return;
    setPickedDay(toKey(nextFreeTime));
    setStartsAt(nextFreeTime);
  };
  const confirm = (): void => {
    if (!startsAt || bookedId) return;
    const bookingId = bookSession({ sessionId: session.id, length, startsAt, notes });
    if (!bookingId) return;
    setBookedId(bookingId);
    router.replace({ pathname: '/booking-confirmed', params: { id: bookingId } });
  };

  return (
    <Screen
      header={<Header title="Book a session" />}
      footer={
        <View className="gap-2">
          {problem ? (
            <Text variant="body-small" className="text-center text-destructive-text">
              {problem}
            </Text>
          ) : (
            <>
              {/* What Confirm books, so you don't scroll back up to check. */}
              {startsAt ? (
                <Text weight="semibold" className="text-center">
                  {`${formatDayAndTime(startsAt)} · ${length} min with ${firstName}`}
                </Text>
              ) : null}
              <CostSummary cost={length} balance={getBalance(bookings)} />
            </>
          )}
          {nextFreeTime ? (
            <Button variant="secondary" size="lg" onPress={pickNextFreeTime}>
              <ButtonText>{`Pick ${formatWhen(nextFreeTime)} instead`}</ButtonText>
            </Button>
          ) : null}
          <Button size="lg" disabled={problem !== null} onPress={confirm}>
            <ButtonText>Confirm booking</ButtonText>
          </Button>
        </View>
      }>
      <Card className="flex-row items-center gap-3">
        <PersonAvatar personId={teacher.id} size="sm" />
        <View className="flex-1">
          <Text weight="semibold">{session.title}</Text>
          <Text variant="body-small" className="text-muted-foreground">
            with {teacher.name} · {formatLengths(session.lengths)}
          </Text>
        </View>
      </Card>

      <Text variant="subhead" className="mt-3">
        1. Pick a length
      </Text>
      <View className="flex-row flex-wrap gap-2">
        {session.lengths.map((option) => (
          <Chip
            key={option}
            label={`${option} min`}
            variant={option === length ? 'selected' : 'outline'}
            ticksOnTap={option !== length}
            onPress={() => setPickedLength(option)}
          />
        ))}
      </View>

      <Text variant="subhead" className="mt-3">
        2. Pick a date
      </Text>
      {hasOpenTimes ? (
        <>
          <View className="flex-row flex-wrap gap-2">
            {dayStarts.map((dayStart) => (
              <Chip
                key={dayStart}
                label={formatDayChip(dayStart)}
                variant={toKey(dayStart) === shownDay ? 'selected' : 'outline'}
                ticksOnTap={toKey(dayStart) !== shownDay}
                onPress={() => pickDay(toKey(dayStart))}
              />
            ))}
          </View>
          <Text variant="subhead" className="mt-3">
            3. Pick a time
          </Text>
          <View className="flex-row flex-wrap gap-2">
            {dayTimes.map((item) => (
              <Chip
                key={item}
                label={formatTime(item)}
                variant={item === startsAt ? 'selected' : 'outline'}
                ticksOnTap
                onPress={() => setStartsAt(item === startsAt ? null : item)}
              />
            ))}
          </View>
        </>
      ) : (
        <Text className="text-muted-foreground">
          {firstName} has no open times this month or next.
        </Text>
      )}

      <Text variant="subhead" className="mt-3">
        {hasOpenTimes ? 4 : 3}. Notes for {firstName}
      </Text>
      <BookingNotesFields notes={notes} onChange={setNotes} />
    </Screen>
  );
};

export default BookSession;
