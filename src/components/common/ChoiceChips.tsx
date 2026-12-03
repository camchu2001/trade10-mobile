import { View } from 'react-native';

import { Chip } from '@/primitives/Chip';
import { Text } from '@/primitives/Text';

type ChoiceChipsProps<T extends string | number> = {
  label: string;
  options: T[];
  // One value, or several when the field allows more than one (offer lengths).
  isPicked: (option: T) => boolean;
  onPress: (option: T) => void;
  // Turns the number options into words, e.g. 15 → "15 min".
  formatOption?: (option: T) => string;
  error?: string;
};

// A form field made of chips: a label, then one chip per option.
export const ChoiceChips = <T extends string | number>({
  label,
  options,
  isPicked,
  onPress,
  formatOption = String,
  error,
}: ChoiceChipsProps<T>) => (
  <View className="gap-2">
    <Text variant="label">{label}</Text>
    <View className="flex-row flex-wrap gap-2">
      {options.map((option) => (
        <Chip
          key={option}
          label={formatOption(option)}
          variant={isPicked(option) ? 'selected' : 'outline'}
          onPress={() => onPress(option)}
        />
      ))}
    </View>
    {error ? (
      <Text variant="body-small" className="text-destructive">
        {error}
      </Text>
    ) : null}
  </View>
);
