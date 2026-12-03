import Check from 'lucide-react-native/icons/check';
import { View } from 'react-native';

import { Icon } from '@/primitives/Icon';
import { Text } from '@/primitives/Text';

type SuccessHeaderProps = { title: string; message: string };

// Check circle, title and one line, for "done" pages (booked, published, session complete).
export const SuccessHeader = ({ title, message }: SuccessHeaderProps) => (
  <View className="items-center gap-2 px-3 pb-2 pt-16">
    <View className="mb-2 size-16 items-center justify-center rounded-full bg-muted">
      <Icon as={Check} size="lg" />
    </View>
    <Text variant="title" className="text-center">
      {title}
    </Text>
    <Text variant="body-small" className="text-center text-muted-foreground">
      {message}
    </Text>
  </View>
);
