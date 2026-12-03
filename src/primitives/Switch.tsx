import { Pressable, View } from 'react-native';
import Animated, { LinearTransition, ReduceMotion } from 'react-native-reanimated';

import { cn } from '@/lib/cn';
import { playSelectionHaptic } from '@/lib/haptics';
import { Text } from '@/primitives/Text';
import { motionDuration } from '@/theme/tokens';

// Slides the thumb to its new side; jumps instead when Reduce Motion is on.
const thumbSlide = LinearTransition.duration(motionDuration.fast).reduceMotion(ReduceMotion.System);

type SwitchProps = {
  label: string;
  value: boolean;
  onChange: (value: boolean) => void;
  className?: string;
};

// An on/off row, like "Repeat these times every week". The whole row (44 tall) is the tap area.
export const Switch = ({ label, value, onChange, className }: SwitchProps) => (
  <Pressable
    accessibilityRole="switch"
    accessibilityLabel={label}
    accessibilityState={{ checked: value }}
    onPress={() => {
      playSelectionHaptic();
      onChange(!value);
    }}
    className={cn('min-h-11 flex-row items-center gap-3', className)}>
    <Text className="flex-1">{label}</Text>
    <View
      className={cn(
        'h-7 w-12 justify-center rounded-full p-0.5',
        value ? 'bg-primary' : 'bg-subtle',
      )}>
      {/* The side is set here, not on the track, so this view redraws and slides on each change. */}
      <Animated.View layout={thumbSlide} style={{ alignSelf: value ? 'flex-end' : 'flex-start' }}>
        <View className="size-6 rounded-full bg-primary-foreground" />
      </Animated.View>
    </View>
  </Pressable>
);
