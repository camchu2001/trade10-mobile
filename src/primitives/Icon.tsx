import type { LucideIcon, LucideProps } from 'lucide-react-native';
import { cssInterop } from 'nativewind';

import { cn } from '@/lib/cn';
import { iconSize } from '@/theme/tokens';

type ColoredIconProps = Omit<LucideProps, 'size'> & {
  as: LucideIcon;
  size: number;
  className?: string;
};

const ColoredIcon = ({ as: IconComponent, ...props }: ColoredIconProps) => (
  <IconComponent {...props} />
);

// Lets a text color class (e.g. text-muted-foreground) set the icon's color.
cssInterop(ColoredIcon, { className: { target: 'style', nativeStyleToProp: { color: true } } });

type IconProps = Omit<ColoredIconProps, 'size'> & { size?: keyof typeof iconSize };

// A Lucide icon at a design-system size. Import icons one by one: `lucide-react-native/icons/house`.
export const Icon = ({ size = 'md', className, ...props }: IconProps) => (
  <ColoredIcon size={iconSize[size]} className={cn('text-foreground', className)} {...props} />
);
