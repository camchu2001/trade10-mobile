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

type InputProps = BaseInputProps & { label?: string; error?: string };

// The bold name above a form field (Input, chip pickers, tag fields).
export const FieldLabel = ({ children }: { children: string }) => (
  <Text weight="semibold">{children}</Text>
);

// A one-line text box with an optional label. `error` outlines it and shows the message below.
export const Input = ({ label, error, className, ...props }: InputProps) => (
  <View className="gap-2">
    {label ? <FieldLabel>{label}</FieldLabel> : null}
    <BaseInput
      accessibilityLabel={label}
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
