import Plus from 'lucide-react-native/icons/plus';
import { useState } from 'react';
import { View } from 'react-native';

import { DayTimes } from '@/components/people/DayTimes';
import { formatLongDay, formatTime, toStartOfDay } from '@/lib/dates';
import { Button, ButtonIcon, ButtonText } from '@/primitives/Button';
import { Calendar } from '@/primitives/Calendar';
import { Chip } from '@/primitives/Chip';
import { Dialog } from '@/primitives/Dialog';
import { Switch } from '@/primitives/Switch';
import { Text } from '@/primitives/Text';
import { useDemoStore } from '@/store/demoStore';
import { getMyTimes, isRepeatingWeekly } from '@/store/selectors';

const pad = (value: number): string => String(value).padStart(2, '0');

// "+ Add time" offers half-hour steps from 8 AM to 8 PM.
const timeOptions = Array.from({ length: 25 }, (_, index) => {
  const minutes = 8 * 60 + index * 30;
  return `${pad(Math.floor(minutes / 60))}:${pad(minutes % 60)}`;
});

// Every day from a month back to a year ahead, to check for times to dot.
const getNearbyDays = (): Date[] => {
  const today = toStartOfDay(new Date());
  return Array.from(
    { length: 30 + 366 },
    (_, index) => new Date(today.getFullYear(), today.getMonth(), today.getDate() - 30 + index),
  );
};

// Profile's Availability tab: pick a day, add or remove its times, and choose whether
// they repeat every week or apply to that day only.
export const AvailabilityEditor = () => {
  const availability = useDemoStore((state) => state.availability);
  const setMyTimes = useDemoStore((state) => state.setMyTimes);
  const setRepeatsWeekly = useDemoStore((state) => state.setRepeatsWeekly);
  const [selectedDay, setSelectedDay] = useState(() => toStartOfDay(new Date()));
  const [isAdding, setIsAdding] = useState(false);
  // The pop-up's times are kept from when it opened, so the list doesn't change while it fades.
  const [freeTimes, setFreeTimes] = useState<string[]>([]);

  const times = getMyTimes(availability, selectedDay);
  const repeats = isRepeatingWeekly(availability, selectedDay);
  const busyDays = getNearbyDays().filter((day) => getMyTimes(availability, day).length > 0);

  const openAdd = (): void => {
    setFreeTimes(timeOptions.filter((time) => !times.includes(time)));
    setIsAdding(true);
  };
  const addTime = (time: string): void => {
    setMyTimes(selectedDay, [...times, time]);
    setIsAdding(false);
  };

  return (
    <>
      <Text className="text-muted-foreground">
        Pick a day, then add or remove the times learners can book with you.
      </Text>
      <Calendar
        selectedDay={selectedDay}
        onSelect={setSelectedDay}
        busyDays={busyDays}
        busyLabel="has open times">
        <DayTimes day={selectedDay} hint="Times in your time zone.">
          <View className="flex-row flex-wrap items-center gap-2">
            {times.map((time) => (
              <Chip
                key={time}
                label={formatTime(time)}
                ticksOnTap
                onRemove={() =>
                  setMyTimes(
                    selectedDay,
                    times.filter((item) => item !== time),
                  )
                }
              />
            ))}
            <Button size="sm" onPress={openAdd}>
              <ButtonIcon as={Plus} />
              <ButtonText>Add time</ButtonText>
            </Button>
          </View>
        </DayTimes>
      </Calendar>
      <Switch
        label="Repeat these times every week"
        value={repeats}
        onChange={(value) => setRepeatsWeekly(selectedDay, value)}
      />

      <Dialog
        visible={isAdding}
        title="Add a time"
        message={`For ${formatLongDay(selectedDay)}${repeats ? ', and the same day every week' : ' only'}.`}
        onClose={() => setIsAdding(false)}>
        <View className="flex-row flex-wrap gap-2">
          {freeTimes.map((time) => (
            <Chip
              key={time}
              size="sm"
              label={formatTime(time)}
              ticksOnTap
              onPress={() => addTime(time)}
            />
          ))}
        </View>
        <Button variant="secondary" size="lg" onPress={() => setIsAdding(false)}>
          <ButtonText>Cancel</ButtonText>
        </Button>
      </Dialog>
    </>
  );
};
