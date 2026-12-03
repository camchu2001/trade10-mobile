import { cva, type VariantProps } from 'class-variance-authority';
import type { ComponentProps } from 'react';
import { Text as RNText } from 'react-native';

import { cn } from '@/lib/cn';
import { maxTextScale } from '@/theme/tokens';

const textVariants = cva('text-foreground', {
  variants: {
    variant: {
      display: 'font-sans-bold text-display',
      headline: 'font-sans-bold text-headline',
      title: 'font-sans-semibold text-title',
      subhead: 'font-sans-semibold text-subhead',
      body: 'font-sans-regular text-body',
      'body-small': 'font-sans-regular text-body-small',
      label: 'font-sans-medium text-label',
    },
    weight: {
      regular: 'font-sans-regular',
      medium: 'font-sans-medium',
      semibold: 'font-sans-semibold',
      bold: 'font-sans-bold',
    },
  },
  defaultVariants: { variant: 'body' },
});

type TextProps = ComponentProps<typeof RNText> & VariantProps<typeof textVariants>;

// Every text in the app. `variant` sets size and default weight; `weight` overrides the weight.
// Grows with the phone's text size setting, up to maxTextScale.
export const Text = ({ variant, weight, className, ...props }: TextProps) => (
  <RNText
    maxFontSizeMultiplier={maxTextScale}
    className={cn(textVariants({ variant, weight }), className)}
    {...props}
  />
);
