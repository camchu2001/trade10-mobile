import ChevronLeft from 'lucide-react-native/icons/chevron-left';
import ChevronRight from 'lucide-react-native/icons/chevron-right';
import { type ReactNode, useState } from 'react';
import { Pressable, View } from 'react-native';

import { cn } from '@/lib/cn';
import { formatLongDay, toDayKey, toStartOfDay } from '@/lib/dates';
import { playSelectionHaptic } from '@/lib/haptics';
import { Button, ButtonIcon } from '@/primitives/Button';
import { Text } from '@/primitives/Text';

const weekdays = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
const monthTitleFormat = new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric' });

type DayTone = 'selected' | 'faded' | 'past' | 'normal';

// Text and dot color per day. Faded = another month's day, or one that can't be picked.
const toneClass: Record<DayTone, { text: string; dot: string }> = {
  selected: { text: 'text-primary-foreground', dot: 'bg-primary-foreground' },
  faded: { text: 'text-subtle', dot: 'bg-subtle' },
  past: { text: 'text-muted-foreground', dot: 'bg-muted-foreground' },
  normal: { text: 'text-foreground', dot: 'bg-foreground' },
};

// Whole weeks, Sunday first, from the week of the 1st to the week of the last day.
const buildWeeks = (month: Date): Date[][] => {
  const year = month.getFullYear();
  const firstGridDay = 1 - new Date(year, month.getMonth(), 1).getDay();
  const dayCount = new Date(year, month.getMonth() + 1, 0).getDate();
  const weekCount = Math.ceil((dayCount - firstGridDay + 1) / 7);
  return Array.from({ length: weekCount }, (_, week) =>
    Array.from(
      { length: 7 },
      (_, weekday) => new Date(year, month.getMonth(), firstGridDay + week * 7 + weekday),
    ),
  );
};

type CalendarProps = {
  selectedDay: Date;
  onSelect: (day: Date) => void;
  busyDays?: Date[];
  // Only days with a dot can be picked (a teacher's open days).
  onlyBusyDays?: boolean;
  // Read out after a dotted day, e.g. "has sessions" or "has open times".
  busyLabel?: string;
  // A busy day's dot color (e.g. its session's skill color). Without it, dots are ink.
  getDotColor?: (day: Date) => string | undefined;
  // Shown under the grid, inside the box: a hint, or the picked day's times.
  children?: ReactNode;
  className?: string;
};

// A month grid in a box: dots on busy days, one selected day, arrows to change month.
export const Calendar = ({
  selectedDay,
  onSelect,
  busyDays = [],
  onlyBusyDays = false,
  busyLabel = 'busy',
  getDotColor,
  children,
  className,
}: CalendarProps) => {
  const [month, setMonth] = useState(
    () => new Date(selectedDay.getFullYear(), selectedDay.getMonth(), 1),
  );
  const today = toStartOfDay(new Date());
  const busyKeys = new Set(busyDays.map(toDayKey));
  const changeMonth = (step: number): void =>
    setMonth(new Date(month.getFullYear(), month.getMonth() + step, 1));

  return (
    <View
      className={cn(
        'gap-2 rounded-lg border border-border bg-surface px-3 py-4 shadow-soft',
        className,
      )}>
      <View className="flex-row items-center justify-between pl-1">
        <Text variant="subhead">{monthTitleFormat.format(month)}</Text>
        <View className="flex-row gap-3">
          <Button
            variant="muted"
            size="icon-sm"
            accessibilityLabel="Previous month"
            onPress={() => changeMonth(-1)}>
            <ButtonIcon as={ChevronLeft} />
          </Button>
          <Button
            variant="muted"
            size="icon-sm"
            accessibilityLabel="Next month"
            onPress={() => changeMonth(1)}>
            <ButtonIcon as={ChevronRight} />
          </Button>
        </View>
      </View>

      <View aria-hidden className="flex-row">
        {weekdays.map((weekday, index) => (
          <Text key={index} variant="label" className="flex-1 text-center text-muted-foreground">
            {weekday}
          </Text>
        ))}
      </View>

      <View>
        {buildWeeks(month).map((week) => (
          <View key={toDayKey(week[0])} className="flex-row">
            {week.map((day) => {
              const isBusy = busyKeys.has(toDayKey(day));
              const isSelected = toDayKey(day) === toDayKey(selectedDay);
              const isDisabled = onlyBusyDays && !isBusy;
              const isToday = toDayKey(day) === toDayKey(today);
              const tone: DayTone = isSelected
                ? 'selected'
                : isDisabled || day.getMonth() !== month.getMonth()
                  ? 'faded'
                  : day < today
                    ? 'past'
                    : 'normal';
              const label = formatLongDay(day);
              return (
                <Pressable
                  key={toDayKey(day)}
                  accessibilityRole="button"
                  accessibilityLabel={isBusy ? `${label}, ${busyLabel}` : label}
                  accessibilityState={{ selected: isSelected, disabled: isDisabled }}
                  disabled={isDisabled}
                  onPress={() => {
                    if (!isSelected) playSelectionHaptic();
                    onSelect(day);
                  }}
                  className="h-11 flex-1 items-center justify-center active:opacity-80">
                  <View
                    className={cn(
                      'size-10 items-center justify-center gap-0.5 rounded-full pt-1',
                      isSelected && 'bg-primary',
                      isToday && !isSelected && 'border border-muted-foreground',
                    )}>
                    <Text
                      weight={isSelected || (onlyBusyDays && isBusy) ? 'semibold' : undefined}
                      className={toneClass[tone].text}>
                      {day.getDate()}
                    </Text>
                    <View
                      className={cn(
                        'size-1.5 rounded-full',
                        isBusy ? (getDotColor?.(day) ?? toneClass[tone].dot) : 'bg-transparent',
                        isBusy && getDotColor && tone === 'faded' && 'opacity-50',
                      )}
                    />
                  </View>
                </Pressable>
              );
            })}
          </View>
        ))}
      </View>

      {children}
    </View>
  );
};
