import type { ComponentProps } from 'react';
import { View } from 'react-native';
import { useReducedMotion } from 'react-native-reanimated';

import { cn } from '@/lib/cn';

// A grey shape that pulses while content loads. Set its size and corners with className.
// It doesn't pulse when the phone's Reduce Motion setting is on (read when the app opens).
export const Skeleton = ({ className, ...props }: ComponentProps<typeof View>) => {
  const shouldPulse = !useReducedMotion();
  return (
    <View
      className={cn('rounded-sm bg-muted', shouldPulse && 'animate-pulse', className)}
      {...props}
    />
  );
};

// Grey stand-ins shaped like ListRow, shown while a list loads. Read out as "Loading".
export const SkeletonList = ({ rows = 3 }: { rows?: number }) => (
  <View accessible accessibilityLabel="Loading" className="gap-3">
    {Array.from({ length: rows }, (_, index) => (
      <View
        key={index}
        className="min-h-16 flex-row items-center gap-3 rounded-md border border-border px-4 py-3">
        <Skeleton className="size-10 rounded-full" />
        <View className="flex-1 gap-2">
          <Skeleton className="h-4 w-3/5" />
          <Skeleton className="h-3 w-2/5" />
        </View>
      </View>
    ))}
  </View>
);
