import { cssInterop } from 'nativewind';
import type { ComponentProps } from 'react';
import { TextInput, View } from 'react-native';

import { cn } from '@/lib/cn';
import { Text } from '@/primitives/Text';
import { maxTextScale } from '@/theme/tokens';

type BaseInputProps = ComponentProps<typeof TextInput>;

export const BaseInput = (props: BaseInputProps) => (
  <TextInput maxFontSizeMultiplier={maxTextScale} {...props} />
);

// Lets a text color class (e.g. placeholderClassName="text-muted-foreground") set the hint text's color.
cssInterop(BaseInput, {
  className: 'style',
  placeholderClassName: { target: false, nativeStyleToProp: { color: 'placeholderTextColor' } },
});

type InputProps = BaseInputProps & { label?: string; error?: string; isRequired?: boolean };

type FieldLabelProps = { children: string; isRequired?: boolean };

// The bold name above a form field (Input, chip pickers, tag fields). Required ones end in a red *.
export const FieldLabel = ({ children, isRequired = false }: FieldLabelProps) => (
  <Text weight="semibold" accessibilityLabel={isRequired ? `${children}, required` : undefined}>
    {children}
    {isRequired ? <Text className="text-destructive-text">{' *'}</Text> : null}
  </Text>
);

// A one-line text box with an optional label. `error` outlines it and shows the message below.
export const Input = ({ label, error, isRequired, className, ...props }: InputProps) => (
  <View className="gap-2">
    {label ? <FieldLabel isRequired={isRequired}>{label}</FieldLabel> : null}
    <BaseInput
      accessibilityLabel={isRequired ? `${label}, required` : label}
      placeholderClassName="text-muted-foreground"
      className={cn(
        'h-11 rounded-sm border bg-surface px-3 font-sans-regular text-body text-foreground',
        error ? 'border-destructive' : 'border-border',
        className,
      )}
      {...props}
    />
    {error ? (
      <Text variant="body-small" className="text-destructive-text">
        {error}
      </Text>
    ) : null}
  </View>
);

// A multi-line text box, at least 96 tall, that grows as you type.
export const TextArea = ({ className, ...props }: InputProps) => (
  <Input
    multiline
    textAlignVertical="top"
    className={cn('h-auto min-h-24 py-3', className)}
    {...props}
  />
);
