import Star from 'lucide-react-native/icons/star';
import { View } from 'react-native';

import { cn } from '@/lib/cn';
import { Icon } from '@/primitives/Icon';
import { Text } from '@/primitives/Text';

// `className` sets the star and text color (grey by default; ink on a colored card).
type RatingProps = { rating: number; reviewCount?: number; detail?: string; className?: string };

// "★ 4.9 (31)", then an optional detail ("· 52 sessions"). A session nobody rated yet shows "New".
export const Rating = ({ rating, reviewCount, detail, className }: RatingProps) => {
  const score =
    reviewCount === 0
      ? 'New'
      : `${rating.toFixed(1)}${reviewCount === undefined ? '' : ` (${reviewCount})`}`;
  return (
    <View className="flex-row items-center gap-1">
      <Icon as={Star} size="sm" className={cn('text-muted-foreground', className)} />
      <Text
        variant="body-small"
        className={cn('shrink text-muted-foreground', className)}
        numberOfLines={1}>
        {detail ? `${score} · ${detail}` : score}
      </Text>
    </View>
  );
};
