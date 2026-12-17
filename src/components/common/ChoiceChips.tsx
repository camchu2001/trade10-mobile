import { View } from 'react-native';

import { Chip } from '@/primitives/Chip';
import { FieldLabel } from '@/primitives/Input';
import { Text } from '@/primitives/Text';

type ChoiceChipsProps<T extends string | number> = {
  label: string;
  options: T[];
  isPicked: (option: T) => boolean;
  // Several can be picked (offer lengths), so every tap changes something.
  canPickMany?: boolean;
  onPress: (option: T) => void;
  // Turns the number options into words, e.g. 15 → "15 min".
  formatOption?: (option: T) => string;
  error?: string;
  isRequired?: boolean;
};

// A form field made of chips: a label, then one chip per option.
export const ChoiceChips = <T extends string | number>({
  label,
  options,
  isPicked,
  onPress,
  formatOption = String,
  canPickMany = false,
  error,
  isRequired,
}: ChoiceChipsProps<T>) => (
  <View className="gap-2">
    <FieldLabel isRequired={isRequired}>{label}</FieldLabel>
    <View className="flex-row flex-wrap gap-2">
      {options.map((option) => (
        <Chip
          key={option}
          label={formatOption(option)}
          variant={isPicked(option) ? 'selected' : 'outline'}
          ticksOnTap={canPickMany || !isPicked(option)}
          onPress={() => onPress(option)}
        />
      ))}
    </View>
    {error ? (
      <Text variant="body-small" className="text-destructive-text">
        {error}
      </Text>
    ) : null}
  </View>
);
