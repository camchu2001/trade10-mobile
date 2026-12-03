import type { LucideIcon, LucideProps } from 'lucide-react-native';
import { cssInterop } from 'nativewind';

import { cn } from '@/lib/cn';
import { iconSize } from '@/theme/tokens';

type ColoredIconProps = Omit<LucideProps, 'size'> & {
  as: LucideIcon;
  size: number;
  filled?: boolean;
  className?: string;
};

// `filled` paints the shape in the icon's color too (a filled star). On web `color` is unset, so
// currentColor takes the class color. Only pass `fill` when set: undefined would fill every icon.
const ColoredIcon = ({ as: IconComponent, filled, ...props }: ColoredIconProps) => (
  <IconComponent {...props} {...(filled ? { fill: props.color ?? 'currentColor' } : {})} />
);

// Lets a text color class (e.g. text-muted-foreground) set the icon's color.
cssInterop(ColoredIcon, { className: { target: 'style', nativeStyleToProp: { color: true } } });

type IconProps = Omit<ColoredIconProps, 'size'> & { size?: keyof typeof iconSize };

// A Lucide icon at a design-system size. Import icons one by one: `lucide-react-native/icons/house`.
export const Icon = ({ size = 'md', className, ...props }: IconProps) => (
  <ColoredIcon size={iconSize[size]} className={cn('text-foreground', className)} {...props} />
);
