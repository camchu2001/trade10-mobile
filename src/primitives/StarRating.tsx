import Star from 'lucide-react-native/icons/star';
import { Pressable, View } from 'react-native';

import { cn } from '@/lib/cn';
import { playSelectionHaptic } from '@/lib/haptics';
import { Icon } from '@/primitives/Icon';

const stars = [1, 2, 3, 4, 5];

type StarRatingProps = {
  // 0 to 5. A read-only score is rounded to whole stars.
  value: number;
  // With it, each star is a 44×44 tap that sets the rating. Without it, small read-only stars.
  onChange?: (value: number) => void;
  className?: string;
};

// Five stars: tap to rate (Session complete), or read-only to show a score.
export const StarRating = ({ value, onChange, className }: StarRatingProps) => {
  const filledCount = Math.round(value);
  const getStarColor = (star: number): string =>
    star <= filledCount ? 'text-foreground' : 'text-muted-foreground';

  if (!onChange) {
    return (
      <View
        accessible
        accessibilityLabel={`Rated ${filledCount} out of 5`}
        className={cn('flex-row gap-0.5', className)}>
        {stars.map((star) => (
          <Icon
            key={star}
            as={Star}
            size="sm"
            filled={star <= filledCount}
            className={getStarColor(star)}
          />
        ))}
      </View>
    );
  }

  return (
    <View className={cn('flex-row', className)}>
      {stars.map((star) => (
        <Pressable
          key={star}
          accessibilityRole="button"
          accessibilityLabel={star === 1 ? '1 star' : `${star} stars`}
          accessibilityState={{ selected: star === filledCount }}
          onPress={() => {
            if (star !== filledCount) playSelectionHaptic();
            onChange(star);
          }}
          className="size-11 items-center justify-center active:opacity-80">
          <Icon as={Star} size="lg" filled={star <= filledCount} className={getStarColor(star)} />
        </Pressable>
      ))}
    </View>
  );
};
