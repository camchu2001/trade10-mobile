import { cva, type VariantProps } from 'class-variance-authority';
import User from 'lucide-react-native/icons/user';
import { View } from 'react-native';

import { cn } from '@/lib/cn';
import { Icon } from '@/primitives/Icon';

const avatarVariants = cva('items-center justify-center overflow-hidden rounded-full bg-muted', {
  variants: {
    size: { xs: 'size-6', sm: 'size-8', md: 'size-10', lg: 'size-14', xl: 'size-20' },
  },
  defaultVariants: { size: 'md' },
});

type AvatarProps = VariantProps<typeof avatarVariants> & { className?: string };

// A round photo spot. Shows a person icon until photos are added.
export const Avatar = ({ size, className }: AvatarProps) => (
  <View className={cn(avatarVariants({ size }), className)}>
    <Icon as={User} size={size === 'lg' || size === 'xl' ? 'lg' : 'sm'} className="text-subtle" />
  </View>
);
