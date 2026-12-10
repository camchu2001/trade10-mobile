import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import { GoneScreen } from '@/components/common/GoneScreen';
import { CostSummary } from '@/components/credits/CostSummary';
import { PersonAvatar } from '@/components/people/PersonAvatar';
import { getTeacher } from '@/data/teachers';
import type { BookingNotes, Length } from '@/data/types';
import { formatDayChip, formatTime, toDayKey } from '@/lib/dates';
import { formatLengths, getFirstName } from '@/lib/format';
import { Button, ButtonText } from '@/primitives/Button';
import { Card } from '@/primitives/Card';
import { Chip } from '@/primitives/Chip';
import { Header } from '@/primitives/Header';
import { Input, TextArea } from '@/primitives/Input';
import { Screen } from '@/primitives/Screen';
import { Text } from '@/primitives/Text';
import { useDemoStore } from '@/store/demoStore';
import { getBalance, getBookingProblem, getOpenTimes } from '@/store/selectors';

const shownDayCount = 5;

const toKey = (iso: string): string => toDayKey(new Date(iso));

const BookSession = () => {
  const { id, time } = useLocalSearchParams<{ id: string; time?: string }>();
  const session = useDemoStore((state) => state.sessions.find((item) => item.id === id));
  const bookings = useDemoStore((state) => state.bookings);
  const blockedIds = useDemoStore((state) => state.blockedIds);
  const bookSession = useDemoStore((state) => state.bookSession);
  const [pickedLength, setPickedLength] = useState<Length | null>(null);
  const [pickedDay, setPickedDay] = useState<string | null>(null);
  const [startsAt, setStartsAt] = useState<string | null>(time ?? null);
  const [notes, setNotes] = useState<BookingNotes>({ practicing: '', needHelp: '', feedback: '' });

  const teacher = session ? getTeacher(session.teacherId) : undefined;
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
  const problem =
    getBookingProblem(session, length, bookings, blockedIds) ??
    (isTimeOpen ? null : 'Pick a time to continue.');

  // A new day clears the picked time; tapping the day already shown changes nothing.
  const pickDay = (key: string): void => {
    if (key === shownDay) return;
    setPickedDay(key);
    setStartsAt(null);
  };
  const changeNote = (field: keyof BookingNotes, text: string): void =>
    setNotes({ ...notes, [field]: text });
  const confirm = (): void => {
    if (!startsAt) return;
    const bookingId = bookSession({ sessionId: session.id, length, startsAt, notes });
    if (bookingId) router.replace({ pathname: '/booking-confirmed', params: { id: bookingId } });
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
            <CostSummary cost={length} balance={getBalance(bookings)} />
          )}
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
                ticksOnTap={item !== startsAt}
                onPress={() => setStartsAt(item)}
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
        {hasOpenTimes ? 4 : 3}. Tell {firstName} what you need
      </Text>
      <Input
        label="What skill are you practicing?"
        placeholder="e.g., what you're working on now"
        value={notes.practicing}
        onChangeText={(text) => changeNote('practicing', text)}
      />
      <TextArea
        label="What specifically do you need help with?"
        placeholder="e.g., where you get stuck"
        value={notes.needHelp}
        onChangeText={(text) => changeNote('needHelp', text)}
      />
      <TextArea
        label="What would you like the teacher to observe or give feedback on?"
        placeholder="e.g., what they should watch for"
        value={notes.feedback}
        onChangeText={(text) => changeNote('feedback', text)}
      />
    </Screen>
  );
};

export default BookSession;
