import { View } from 'react-native';

import { Chip } from '@/primitives/Chip';
import { Text } from '@/primitives/Text';

// A wrapping row of plain tags (skills, interests, session facts).
export const TagList = ({ tags }: { tags: string[] }) =>
  tags.length > 0 ? (
    <View className="flex-row flex-wrap gap-2">
      {tags.map((tag) => (
        <Chip key={tag} label={tag} />
      ))}
    </View>
  ) : (
    <Text className="text-muted-foreground">None yet.</Text>
  );
