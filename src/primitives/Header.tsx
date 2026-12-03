import { router } from 'expo-router';
import ChevronLeft from 'lucide-react-native/icons/chevron-left';
import { View } from 'react-native';

import { Button, ButtonIcon, ButtonText } from '@/primitives/Button';
import { Text } from '@/primitives/Text';

// Back arrow and title, for pages opened on top of a tab.
export const Header = ({ title }: { title: string }) => (
  <View className="h-12 flex-row items-center gap-1 px-3">
    <Button variant="ghost" size="icon" accessibilityLabel="Back" onPress={() => router.back()}>
      <ButtonIcon as={ChevronLeft} size="lg" />
    </Button>
    <Text variant="subhead">{title}</Text>
  </View>
);

type SheetHeaderProps = { title: string; onSave: () => void };

// Cancel, centered title and Save, for pages that slide up.
export const SheetHeader = ({ title, onSave }: SheetHeaderProps) => (
  <View className="h-14 flex-row items-center justify-between px-2">
    <Text variant="subhead" className="absolute inset-x-0 text-center">
      {title}
    </Text>
    <Button variant="ghost" onPress={() => router.back()}>
      <ButtonText weight="regular" className="text-muted-foreground">
        Cancel
      </ButtonText>
    </Button>
    <Button variant="ghost" onPress={onSave}>
      <ButtonText>Save</ButtonText>
    </Button>
  </View>
);
