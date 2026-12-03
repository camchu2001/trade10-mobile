import { Pressable, View } from 'react-native';

import { cn } from '@/lib/cn';
import { Text } from '@/primitives/Text';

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
    onPress={() => onChange(!value)}
    className={cn('min-h-11 flex-row items-center gap-3', className)}>
    <Text className="flex-1">{label}</Text>
    <View
      className={cn(
        'h-7 w-12 justify-center rounded-full p-0.5',
        value ? 'items-end bg-primary' : 'items-start bg-subtle',
      )}>
      <View className="size-6 rounded-full bg-primary-foreground" />
    </View>
  </Pressable>
);
