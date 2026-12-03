import { cva, type VariantProps } from 'class-variance-authority';
import type { ComponentProps } from 'react';
import { View } from 'react-native';

import { cn } from '@/lib/cn';

const cardVariants = cva('gap-2 rounded-md p-4', {
  variants: {
    variant: { outline: 'border border-border bg-card', muted: 'bg-muted' },
  },
  defaultVariants: { variant: 'outline' },
});

type CardProps = ComponentProps<typeof View> & VariantProps<typeof cardVariants>;

// A box that groups content: outlined (notes, request cards) or grey (credit stats).
export const Card = ({ variant, className, ...props }: CardProps) => (
  <View className={cn(cardVariants({ variant }), className)} {...props} />
);
