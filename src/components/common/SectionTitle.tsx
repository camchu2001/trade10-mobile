import { type Href, router } from 'expo-router';
import { View } from 'react-native';

import { Button, ButtonText } from '@/primitives/Button';
import { Text } from '@/primitives/Text';

type SectionTitleProps = { title: string; linkLabel: string; href: Href };

// A section title with a small link on the right ("See all", "View all").
export const SectionTitle = ({ title, linkLabel, href }: SectionTitleProps) => (
  <View className="mt-3 flex-row items-center justify-between">
    <Text variant="subhead">{title}</Text>
    <Button
      variant="ghost"
      size="sm"
      accessibilityLabel={`${linkLabel}: ${title}`}
      onPress={() => router.push(href)}
      className="px-0">
      <ButtonText weight="regular" className="text-muted-foreground">
        {linkLabel}
      </ButtonText>
    </Button>
  </View>
);
