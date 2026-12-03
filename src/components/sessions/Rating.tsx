import Star from 'lucide-react-native/icons/star';
import { View } from 'react-native';

import { Icon } from '@/primitives/Icon';
import { Text } from '@/primitives/Text';

type RatingProps = { rating: number; reviewCount?: number; detail?: string };

// "★ 4.9 (31)", then an optional detail ("· 52 sessions"). A session nobody rated yet shows "New".
export const Rating = ({ rating, reviewCount, detail }: RatingProps) => {
  const score =
    reviewCount === 0
      ? 'New'
      : `${rating.toFixed(1)}${reviewCount === undefined ? '' : ` (${reviewCount})`}`;
  return (
    <View className="flex-row items-center gap-1">
      <Icon as={Star} size="sm" className="text-muted-foreground" />
      <Text variant="body-small" className="shrink text-muted-foreground" numberOfLines={1}>
        {detail ? `${score} · ${detail}` : score}
      </Text>
    </View>
  );
};
