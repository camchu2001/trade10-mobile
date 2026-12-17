import { cva, type VariantProps } from 'class-variance-authority';
import { type ComponentProps, createContext, type ReactNode, useContext } from 'react';
import { Pressable, View } from 'react-native';

import { cn } from '@/lib/cn';
import { Icon } from '@/primitives/Icon';
import { Text } from '@/primitives/Text';
import { minTapSize } from '@/theme/tokens';

const buttonVariants = cva('flex-row items-center justify-center gap-2 active:opacity-80', {
  variants: {
    variant: {
      primary: 'bg-primary',
      secondary: 'border border-primary bg-surface',
      muted: 'bg-muted',
      ghost: 'bg-transparent',
      'destructive-outline': 'border border-destructive bg-surface',
      // Skill-color fills for Home's shortcuts.
      lilac: 'bg-card-2',
      sage: 'bg-card-1',
    },
    size: {
      sm: 'h-8 rounded-full px-4',
      // A card's own action, like Offer to help: a bit bigger than sm, with the cards' soft corners.
      compact: 'h-9 rounded-md px-4',
      md: 'h-10 rounded-md px-4',
      lg: 'h-12 rounded-md px-5',
      icon: 'size-10 rounded-full',
      'icon-sm': 'size-8 rounded-full',
      // Floats over the page (FloatingButton): round with just an icon, wider with a label.
      floating: 'h-12 min-w-12 rounded-full px-3.5 shadow-float',
      // A pill with its icon in a white dot at the start (Home's shortcuts). Grows taller when
      // big text wraps the words.
      shortcut: 'min-h-12 justify-start gap-1.5 rounded-full py-1 pl-1.5 pr-3',
    },
  },
  defaultVariants: { variant: 'primary', size: 'md' },
});

type ButtonVariant = NonNullable<VariantProps<typeof buttonVariants>['variant']>;
type ButtonSize = NonNullable<VariantProps<typeof buttonVariants>['size']>;

const contentColor: Record<ButtonVariant, string> = {
  primary: 'text-primary-foreground',
  secondary: 'text-foreground',
  muted: 'text-foreground',
  ghost: 'text-foreground',
  'destructive-outline': 'text-destructive-text',
  lilac: 'text-foreground',
  sage: 'text-foreground',
};

// Pads small buttons' touch area up to 44×44 without changing how they look.
const tapPadding: Record<ButtonSize, number> = {
  sm: (minTapSize - 32) / 2,
  compact: (minTapSize - 36) / 2,
  md: (minTapSize - 40) / 2,
  lg: 0,
  icon: (minTapSize - 40) / 2,
  'icon-sm': (minTapSize - 32) / 2,
  floating: 0,
  shortcut: 0,
};

const ButtonContext = createContext<{ variant: ButtonVariant; size: ButtonSize }>({
  variant: 'primary',
  size: 'md',
});

type ButtonProps = Omit<ComponentProps<typeof Pressable>, 'children'> &
  VariantProps<typeof buttonVariants> & { children: ReactNode };

// Compose with ButtonText and ButtonIcon; they take their color from the variant.
export const Button = ({
  variant = 'primary',
  size = 'md',
  disabled,
  className,
  children,
  ...props
}: ButtonProps) => (
  <ButtonContext.Provider value={{ variant: variant ?? 'primary', size: size ?? 'md' }}>
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      hitSlop={tapPadding[size ?? 'md']}
      className={cn(buttonVariants({ variant, size }), disabled && 'opacity-50', className)}
      {...props}>
      {children}
    </Pressable>
  </ButtonContext.Provider>
);

export const ButtonText = ({ className, ...props }: ComponentProps<typeof Text>) => {
  const { variant, size } = useContext(ButtonContext);
  return (
    <Text
      variant={size === 'sm' || size === 'compact' ? 'body-small' : 'body'}
      // Bold so red words on white read clearly.
      weight={variant === 'destructive-outline' ? 'bold' : 'semibold'}
      className={cn(contentColor[variant], size === 'shortcut' && 'shrink', className)}
      {...props}
    />
  );
};

export const ButtonIcon = ({ className, ...props }: ComponentProps<typeof Icon>) => {
  const { variant, size } = useContext(ButtonContext);
  const icon = <Icon size="sm" className={cn(contentColor[variant], className)} {...props} />;
  if (size !== 'shortcut') return icon;
  return <View className="size-8 items-center justify-center rounded-full bg-surface">{icon}</View>;
};
