import { router } from 'expo-router';
import ChevronRight from 'lucide-react-native/icons/chevron-right';
import GraduationCap from 'lucide-react-native/icons/graduation-cap';
import HandHelping from 'lucide-react-native/icons/hand-helping';
import X from 'lucide-react-native/icons/x';
import { View } from 'react-native';

import { Button, ButtonIcon, ButtonText } from '@/primitives/Button';
import { Icon } from '@/primitives/Icon';
import { Sheet } from '@/primitives/Sheet';
import { Text } from '@/primitives/Text';

const choices = [
  {
    href: '/request/new',
    variant: 'lilac',
    icon: HandHelping,
    title: 'Ask for help',
    line: 'Post what you need. Teachers offer a session.',
  },
  {
    href: '/session/new',
    variant: 'sage',
    icon: GraduationCap,
    title: 'Teach a session',
    line: 'Offer a skill. Learners book a time with you.',
  },
] as const;

type CreateSheetProps = { visible: boolean; onClose: () => void };

// What the tab bar's + opens: Ask for help (New request) or Teach a session (Create session).
export const CreateSheet = ({ visible, onClose }: CreateSheetProps) => {
  const open = (href: (typeof choices)[number]['href']): void => {
    onClose();
    router.push(href);
  };

  return (
    <Sheet
      visible={visible}
      title="What do you want to do?"
      onClose={onClose}
      action={
        <Button variant="ghost" size="icon-sm" accessibilityLabel="Close" onPress={onClose}>
          <ButtonIcon as={X} />
        </Button>
      }>
      {choices.map((choice) => (
        <Button
          key={choice.href}
          variant={choice.variant}
          size="choice"
          onPress={() => open(choice.href)}>
          <ButtonIcon as={choice.icon} size="md" />
          <View className="flex-1">
            <ButtonText>{choice.title}</ButtonText>
            <Text variant="body-small">{choice.line}</Text>
          </View>
          <Icon as={ChevronRight} size="sm" />
        </Button>
      ))}
    </Sheet>
  );
};
