import { cva, type VariantProps } from 'class-variance-authority';
import type { LucideIcon } from 'lucide-react-native';
import X from 'lucide-react-native/icons/x';
import { Pressable, View } from 'react-native';

import { cn } from '@/lib/cn';
import { playSelectionHaptic } from '@/lib/haptics';
import { Icon } from '@/primitives/Icon';
import { Text } from '@/primitives/Text';
import { minTapSize } from '@/theme/tokens';

const chipVariants = cva('flex-row items-center justify-center gap-1 border', {
  variants: {
    variant: {
      outline: 'border-border bg-surface',
      selected: 'border-primary bg-primary',
      muted: 'border-muted bg-muted',
      credits: 'border-credits bg-credits',
      spent: 'border-spent bg-spent',
      earned: 'border-earned bg-earned',
      success: 'border-success bg-surface',
    },
    size: { sm: 'h-7 px-3', md: 'h-9 px-4' },
    // Square matches a compact button, so a status can take the button's place (Offer sent).
    shape: { pill: 'rounded-full', square: 'rounded-md' },
  },
  defaultVariants: { variant: 'outline', size: 'md', shape: 'pill' },
});

type ChipVariant = NonNullable<VariantProps<typeof chipVariants>['variant']>;
type ChipSize = NonNullable<VariantProps<typeof chipVariants>['size']>;

const textColor: Record<ChipVariant, string> = {
  outline: 'text-foreground',
  selected: 'text-primary-foreground',
  muted: 'text-foreground',
  credits: 'text-foreground',
  spent: 'text-foreground',
  earned: 'text-foreground',
  success: 'text-success',
};

// Pads the touch area up to 44 tall without changing how the chip looks.
const tapPadding: Record<ChipSize, number> = {
  sm: (minTapSize - 28) / 2,
  md: (minTapSize - 36) / 2,
};

type ChipProps = VariantProps<typeof chipVariants> & {
  label: string;
  // Read out instead of the label on tap chips, when the label alone is unclear (e.g. "45 min").
  accessibilityLabel?: string;
  // Shown before the label, like the credit pill's clock.
  icon?: LucideIcon;
  // A small color dot before the label, like a skill's color (bg-card-2).
  dotClassName?: string;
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
  accessibilityLabel,
  icon,
  dotClassName,
  variant = 'outline',
  size = 'md',
  shape,
  onPress,
  onRemove,
  ticksOnTap,
  className,
}: ChipProps) => {
  const color = textColor[variant ?? 'outline'];
  const content = (
    <>
      {icon ? <Icon as={icon} size="sm" className={color} /> : null}
      {dotClassName ? <View className={cn('mr-0.5 size-2.5 rounded-full', dotClassName)} /> : null}
      <Text
        variant={size === 'sm' ? 'label' : 'body-small'}
        weight={variant === 'success' ? 'semibold' : undefined}
        className={color}>
        {label}
      </Text>
      {onRemove ? <Icon as={X} size="sm" className={color} /> : null}
    </>
  );
  const classes = cn(chipVariants({ variant, size, shape }), className);

  if (!onPress && !onRemove) return <View className={classes}>{content}</View>;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={onRemove ? `Remove ${label}` : (accessibilityLabel ?? label)}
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
