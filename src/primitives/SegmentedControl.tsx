import type { LucideIcon } from 'lucide-react-native';
import { Pressable, View } from 'react-native';

import { cn } from '@/lib/cn';
import { playSelectionHaptic } from '@/lib/haptics';
import { Icon } from '@/primitives/Icon';
import { Text } from '@/primitives/Text';
import { minTapSize } from '@/theme/tokens';

type SegmentedSize = 'sm' | 'md';

const trackHeight: Record<SegmentedSize, string> = { sm: 'h-8', md: 'h-10' };

// Pads each option's touch area up to 44 tall (the option sits 8 below the track's height).
const tapPadding: Record<SegmentedSize, number> = {
  sm: (minTapSize - 24) / 2,
  md: (minTapSize - 32) / 2,
};

// With `icon`, only the icon shows and `label` is read out by the screen reader.
type SegmentedOption<T extends string> = { value: T; label: string; icon?: LucideIcon };

type SegmentedControlProps<T extends string> = {
  options: SegmentedOption<T>[];
  value: T;
  onChange: (value: T) => void;
  size?: SegmentedSize;
  className?: string;
};

// A grey track of 2+ options where one is picked: About / Availability, or list / calendar icons.
export const SegmentedControl = <T extends string>({
  options,
  value,
  onChange,
  size = 'md',
  className,
}: SegmentedControlProps<T>) => (
  <View
    accessibilityRole="tablist"
    className={cn('flex-row rounded-full bg-muted p-1', trackHeight[size], className)}>
    {options.map((option) => {
      const isSelected = option.value === value;
      const color = isSelected ? 'text-foreground' : 'text-muted-foreground';
      return (
        <Pressable
          key={option.value}
          accessibilityRole="tab"
          accessibilityLabel={option.label}
          accessibilityState={{ selected: isSelected }}
          hitSlop={{ top: tapPadding[size], bottom: tapPadding[size] }}
          onPress={() => {
            if (!isSelected) playSelectionHaptic();
            onChange(option.value);
          }}
          className={cn(
            'h-full items-center justify-center rounded-full border',
            option.icon ? 'w-11' : 'flex-1 px-3',
            isSelected ? 'border-border bg-background' : 'border-transparent',
          )}>
          {option.icon ? (
            <Icon as={option.icon} size={size} className={color} />
          ) : (
            <Text
              variant={size === 'sm' ? 'label' : 'body-small'}
              weight={isSelected ? 'semibold' : undefined}
              className={color}>
              {option.label}
            </Text>
          )}
        </Pressable>
      );
    })}
  </View>
);
