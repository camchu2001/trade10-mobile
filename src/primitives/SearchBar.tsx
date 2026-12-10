import Search from 'lucide-react-native/icons/search';
import X from 'lucide-react-native/icons/x';
import { type ComponentProps, useState } from 'react';
import { Pressable, View } from 'react-native';

import { cn } from '@/lib/cn';
import { Button, ButtonIcon } from '@/primitives/Button';
import { Icon } from '@/primitives/Icon';
import { BaseInput } from '@/primitives/Input';
import { Text } from '@/primitives/Text';

// The shadow stays on while typing: taking it off rebuilt the text box on phones, so it lost focus.
const boxClasses =
  'h-11 flex-row items-center gap-2 rounded-sm border bg-surface pl-3 pr-1 shadow-soft';

type SearchBarProps = Omit<ComponentProps<typeof BaseInput>, 'value' | 'onChangeText'> & {
  value: string;
  onChangeText: (text: string) => void;
};

// White search box with a search icon. It's outlined in ink while typing, and × clears the text.
export const SearchBar = ({
  value,
  onChangeText,
  onFocus,
  onBlur,
  className,
  ...props
}: SearchBarProps) => {
  const [isFocused, setIsFocused] = useState(false);
  return (
    <View className={cn(boxClasses, isFocused ? 'border-foreground' : 'border-border', className)}>
      <Icon as={Search} className="text-muted-foreground" />
      <BaseInput
        value={value}
        onChangeText={onChangeText}
        accessibilityRole="search"
        returnKeyType="search"
        placeholderClassName="text-muted-foreground"
        className="h-full flex-1 font-sans-regular text-body text-foreground"
        onFocus={(event) => {
          setIsFocused(true);
          onFocus?.(event);
        }}
        onBlur={(event) => {
          setIsFocused(false);
          onBlur?.(event);
        }}
        {...props}
      />
      {value ? (
        <Button
          variant="ghost"
          size="icon"
          accessibilityLabel="Clear search"
          onPress={() => onChangeText('')}>
          <ButtonIcon as={X} className="text-muted-foreground" />
        </Button>
      ) : null}
    </View>
  );
};

type SearchButtonProps = { placeholder: string; onPress: () => void };

// Looks like an empty SearchBar; a tap opens the search page (Home).
export const SearchButton = ({ placeholder, onPress }: SearchButtonProps) => (
  <Pressable
    accessibilityRole="button"
    accessibilityLabel={placeholder}
    onPress={onPress}
    className={cn(boxClasses, 'border-border active:opacity-80')}>
    <Icon as={Search} className="text-muted-foreground" />
    <Text className="text-muted-foreground">{placeholder}</Text>
  </Pressable>
);
