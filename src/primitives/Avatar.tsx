import { cva, type VariantProps } from 'class-variance-authority';
import User from 'lucide-react-native/icons/user';
import { View } from 'react-native';

import { cn } from '@/lib/cn';
import { Icon } from '@/primitives/Icon';

const avatarVariants = cva('items-center justify-center overflow-hidden rounded-full', {
  variants: {
    size: { xs: 'size-6', sm: 'size-8', md: 'size-10', lg: 'size-14', xl: 'size-20' },
    // Salmon marks you; everyone else is beige.
    isYou: { true: 'bg-you', false: 'bg-muted' },
  },
  defaultVariants: { size: 'md', isYou: false },
});

type AvatarProps = VariantProps<typeof avatarVariants> & { className?: string };

// A round photo spot. Shows a person icon until photos are added.
export const Avatar = ({ size, isYou, className }: AvatarProps) => (
  <View className={cn(avatarVariants({ size, isYou }), className)}>
    <Icon
      as={User}
      size={size === 'lg' || size === 'xl' ? 'lg' : 'sm'}
      className={isYou ? 'text-foreground' : 'text-muted-foreground'}
    />
  </View>
);
