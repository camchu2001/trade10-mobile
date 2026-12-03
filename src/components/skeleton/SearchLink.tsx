import { router } from 'expo-router';
import Search from 'lucide-react-native/icons/search';
import { Pressable } from 'react-native';

import { Icon } from '@/primitives/Icon';
import { Text } from '@/primitives/Text';

// Home's search bar: opens the Search page. The real search box comes in 2c.
export const SearchLink = () => (
  <Pressable
    accessibilityRole="button"
    onPress={() => router.push('/search')}
    className="h-11 flex-row items-center gap-2 rounded-md bg-muted px-4 active:opacity-80">
    <Icon as={Search} className="text-muted-foreground" />
    <Text className="text-muted-foreground">Search a skill, e.g. guitar</Text>
  </Pressable>
);
