import { cva, type VariantProps } from 'class-variance-authority';
import type { ComponentProps } from 'react';
import { View } from 'react-native';

import { cn } from '@/lib/cn';

const cardVariants = cva('gap-2 rounded-md p-4', {
  variants: {
    variant: { surface: 'border border-border bg-surface shadow-soft', credits: 'bg-credits' },
  },
  defaultVariants: { variant: 'surface' },
});

type CardProps = ComponentProps<typeof View> & VariantProps<typeof cardVariants>;

// A box that groups content: white (notes, request cards) or yellow (your credit balance).
export const Card = ({ variant, className, ...props }: CardProps) => (
  <View className={cn(cardVariants({ variant }), className)} {...props} />
);
