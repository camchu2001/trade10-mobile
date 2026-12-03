import { View } from 'react-native';

import { cn } from '@/lib/cn';
import { Text } from '@/primitives/Text';

type PlaceholderProps = { label: string; className?: string };

// Grey box standing in for a page's content until step 3 builds it. Set the height with className.
export const Placeholder = ({ label, className }: PlaceholderProps) => (
  <View className={cn('h-24 items-center justify-center rounded-md bg-muted px-6', className)}>
    <Text variant="body-small" className="text-center text-subtle">
      {label}
    </Text>
  </View>
);
