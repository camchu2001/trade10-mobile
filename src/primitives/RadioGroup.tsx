import { Pressable, View } from 'react-native';

import { cn } from '@/lib/cn';
import { playSelectionHaptic } from '@/lib/haptics';
import { Text } from '@/primitives/Text';

type RadioOption<T extends string> = { value: T; label: string };

type RadioGroupProps<T extends string> = {
  options: RadioOption<T>[];
  // Nothing is picked until the first tap.
  value?: T;
  onChange: (value: T) => void;
  className?: string;
};

// A list where one option is picked, like the report reasons. Each row is 44 tall.
export const RadioGroup = <T extends string>({
  options,
  value,
  onChange,
  className,
}: RadioGroupProps<T>) => (
  <View accessibilityRole="radiogroup" className={className}>
    {options.map((option) => {
      const isSelected = option.value === value;
      return (
        <Pressable
          key={option.value}
          accessibilityRole="radio"
          accessibilityLabel={option.label}
          accessibilityState={{ checked: isSelected }}
          onPress={() => {
            if (!isSelected) playSelectionHaptic();
            onChange(option.value);
          }}
          className="min-h-11 flex-row items-center gap-3 active:opacity-80">
          <View
            className={cn(
              'size-5 items-center justify-center rounded-full border-2',
              isSelected ? 'border-primary' : 'border-muted-foreground',
            )}>
            {isSelected ? <View className="size-2.5 rounded-full bg-primary" /> : null}
          </View>
          <Text className="flex-1">{option.label}</Text>
        </Pressable>
      );
    })}
  </View>
);
