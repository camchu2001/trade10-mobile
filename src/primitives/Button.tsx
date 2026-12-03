import { cva, type VariantProps } from 'class-variance-authority';
import { type ComponentProps, createContext, type ReactNode, useContext } from 'react';
import { Pressable } from 'react-native';

import { cn } from '@/lib/cn';
import { Icon } from '@/primitives/Icon';
import { Text } from '@/primitives/Text';
import { minTapSize } from '@/theme/tokens';

const buttonVariants = cva('flex-row items-center justify-center gap-2 active:opacity-80', {
  variants: {
    variant: {
      primary: 'bg-primary',
      secondary: 'border border-primary bg-background',
      muted: 'bg-muted',
      ghost: 'bg-transparent',
      destructive: 'bg-destructive',
    },
    size: {
      sm: 'h-8 rounded-full px-4',
      md: 'h-10 rounded-md px-4',
      lg: 'h-12 rounded-md px-5',
      icon: 'size-10 rounded-full',
      'icon-sm': 'size-8 rounded-full',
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
  // White, like primary, until a destructive text color is decided.
  destructive: 'text-primary-foreground',
};

// Pads small buttons' touch area up to 44×44 without changing how they look.
const tapPadding: Record<ButtonSize, number> = {
  sm: (minTapSize - 32) / 2,
  md: (minTapSize - 40) / 2,
  lg: 0,
  icon: (minTapSize - 40) / 2,
  'icon-sm': (minTapSize - 32) / 2,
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
      variant={size === 'sm' ? 'body-small' : 'body'}
      weight="semibold"
      className={cn(contentColor[variant], className)}
      {...props}
    />
  );
};

export const ButtonIcon = ({ className, ...props }: ComponentProps<typeof Icon>) => {
  const { variant } = useContext(ButtonContext);
  return <Icon size="sm" className={cn(contentColor[variant], className)} {...props} />;
};
