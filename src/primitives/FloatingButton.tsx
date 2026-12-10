import type { LucideIcon } from 'lucide-react-native';
import Animated, { useAnimatedStyle, withTiming } from 'react-native-reanimated';

import { useTextScale } from '@/hooks/useTextScale';
import { Button, ButtonIcon, ButtonText } from '@/primitives/Button';
import { motionDuration } from '@/theme/tokens';

// Room for a short label like "New request" at normal text size. It grows with the phone's
// text size, like the label does, so bigger text isn't cut off.
const labelWidth = 120;
const labelGap = 8;

type FloatingButtonProps = {
  icon: LucideIcon;
  // Shown when expanded, and always read out.
  label: string;
  isExpanded: boolean;
  onPress: () => void;
};

// A round button floating over the page. Expanded, its label slides out next to the icon:
// Community shows "+ New request" at the top of the page, then just + once you scroll.
export const FloatingButton = ({ icon, label, isExpanded, onPress }: FloatingButtonProps) => {
  const maxLabelWidth = labelWidth * useTextScale();
  const labelStyle = useAnimatedStyle(() => {
    const timing = { duration: motionDuration.medium };
    return {
      maxWidth: withTiming(isExpanded ? maxLabelWidth : 0, timing),
      marginLeft: withTiming(isExpanded ? labelGap : 0, timing),
      opacity: withTiming(isExpanded ? 1 : 0, timing),
    };
  });
  return (
    <Button size="floating" accessibilityLabel={label} onPress={onPress} className="gap-0">
      <ButtonIcon as={icon} />
      <Animated.View style={[{ overflow: 'hidden' }, labelStyle]}>
        <ButtonText numberOfLines={1} ellipsizeMode="clip">
          {label}
        </ButtonText>
      </Animated.View>
    </Button>
  );
};
