import type { ReactNode } from 'react';
import { View } from 'react-native';

import { formatLongDay } from '@/lib/dates';
import { Text } from '@/primitives/Text';

type DayTimesProps = { day: Date; hint: string; children: ReactNode };

// Under a Calendar's grid: the picked day, its time chips, then a small hint.
export const DayTimes = ({ day, hint, children }: DayTimesProps) => (
  <View className="mt-2 gap-3 border-t border-border px-1 pt-4">
    <Text weight="semibold">{formatLongDay(day)}</Text>
    {children}
    <Text variant="label" className="text-muted-foreground">
      {hint}
    </Text>
  </View>
);
