import { cva, type VariantProps } from 'class-variance-authority';
import User from 'lucide-react-native/icons/user';
import type { ReactNode } from 'react';
import { View } from 'react-native';

import { cn } from '@/lib/cn';
import { Icon } from '@/primitives/Icon';

const avatarVariants = cva('items-center justify-center overflow-hidden rounded-full', {
  variants: {
    size: {
      xs: 'size-6',
      sm: 'size-8',
      md: 'size-10',
      lg: 'size-14',
      xl: 'size-20',
      '2xl': 'size-24',
      '3xl': 'size-40',
    },
    // Salmon marks you; everyone else is beige unless a color class is passed.
    isYou: { true: 'bg-you', false: 'bg-muted' },
  },
  defaultVariants: { size: 'md', isYou: false },
});

// Photo spots this big show the bigger person icon.
const bigSizes = new Set(['lg', 'xl', '2xl', '3xl']);

type AvatarProps = VariantProps<typeof avatarVariants> & {
  className?: string;
  children?: ReactNode;
};

// A round photo spot: a drawn face, or a person icon.
export const Avatar = ({ size, isYou, className, children }: AvatarProps) => (
  <View className={cn(avatarVariants({ size, isYou }), className)}>
    {children ?? (
      <Icon
        as={User}
        size={bigSizes.has(size ?? 'md') ? 'lg' : 'sm'}
        className={isYou ? 'text-foreground' : 'text-muted-foreground'}
      />
    )}
  </View>
);
