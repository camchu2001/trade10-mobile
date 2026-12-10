import { View } from 'react-native';

import { Chip } from '@/primitives/Chip';
import { Text } from '@/primitives/Text';

// A wrapping row of plain tags (skills, interests, session facts). Small beige labels with no
// edge, so they never look like the white filter chips or the black buttons.
export const TagList = ({ tags }: { tags: string[] }) =>
  tags.length > 0 ? (
    <View className="flex-row flex-wrap gap-2">
      {tags.map((tag) => (
        <Chip key={tag} label={tag} variant="muted" size="sm" />
      ))}
    </View>
  ) : (
    <Text className="text-muted-foreground">None yet.</Text>
  );
