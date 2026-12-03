import { cva, type VariantProps } from 'class-variance-authority';
import type { LucideIcon } from 'lucide-react-native';
import X from 'lucide-react-native/icons/x';
import { Pressable, View } from 'react-native';

import { cn } from '@/lib/cn';
import { playSelectionHaptic } from '@/lib/haptics';
import { Icon } from '@/primitives/Icon';
import { Text } from '@/primitives/Text';
import { minTapSize } from '@/theme/tokens';

const chipVariants = cva('flex-row items-center justify-center gap-1 rounded-full border', {
  variants: {
    variant: {
      outline: 'border-border bg-background',
      selected: 'border-primary bg-primary',
      muted: 'border-muted bg-muted',
    },
    size: { sm: 'h-7 px-3', md: 'h-9 px-4' },
  },
  defaultVariants: { variant: 'outline', size: 'md' },
});

type ChipSize = NonNullable<VariantProps<typeof chipVariants>['size']>;

// Pads the touch area up to 44 tall without changing how the chip looks.
const tapPadding: Record<ChipSize, number> = {
  sm: (minTapSize - 28) / 2,
  md: (minTapSize - 36) / 2,
};

type ChipProps = VariantProps<typeof chipVariants> & {
  label: string;
  // Shown before the label, like the credit pill's clock.
  icon?: LucideIcon;
  onPress?: () => void;
  onRemove?: () => void;
  // A light tick on tap. For chips that pick or remove something, not links like CreditPill.
  ticksOnTap?: boolean;
  className?: string;
};

// A pill for tags, filters and time slots. With `onRemove` it shows an × and a tap removes it.
// Without `onPress` or `onRemove` it's a plain tag, not a button.
export const Chip = ({
  label,
  icon,
  variant = 'outline',
  size = 'md',
  onPress,
  onRemove,
  ticksOnTap,
  className,
}: ChipProps) => {
  const textColor = variant === 'selected' ? 'text-primary-foreground' : 'text-foreground';
  const content = (
    <>
      {icon ? <Icon as={icon} size="sm" className={textColor} /> : null}
      <Text variant={size === 'sm' ? 'label' : 'body-small'} className={textColor}>
        {label}
      </Text>
      {onRemove ? <Icon as={X} size="sm" className={textColor} /> : null}
    </>
  );
  const classes = cn(chipVariants({ variant, size }), className);

  if (!onPress && !onRemove) return <View className={classes}>{content}</View>;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={onRemove ? `Remove ${label}` : label}
      accessibilityState={{ selected: variant === 'selected' }}
      hitSlop={tapPadding[size ?? 'md']}
      onPress={() => {
        if (ticksOnTap) playSelectionHaptic();
        (onRemove ?? onPress)?.();
      }}
      className={cn(classes, 'active:opacity-80')}>
      {content}
    </Pressable>
  );
};
