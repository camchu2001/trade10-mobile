import type { BottomTabBarProps } from 'expo-router/tabs';
import type { LucideIcon } from 'lucide-react-native';
import Calendar from 'lucide-react-native/icons/calendar';
import House from 'lucide-react-native/icons/house';
import User from 'lucide-react-native/icons/user';
import Users from 'lucide-react-native/icons/users';
import { Pressable, View } from 'react-native';

import { cn } from '@/lib/cn';
import { playSelectionHaptic } from '@/lib/haptics';
import { Icon } from '@/primitives/Icon';
import { Text } from '@/primitives/Text';

const tabs: Record<string, { label: string; icon: LucideIcon }> = {
  '(home)': { label: 'Home', icon: House },
  sessions: { label: 'My Sessions', icon: Calendar },
  community: { label: 'Community', icon: Users },
  profile: { label: 'Profile', icon: User },
};

// The 4-tab bar from the Figma: the active tab's icon sits in a grey pill.
export const TabBar = ({ state, emitter, navigateToTab, insets }: BottomTabBarProps) => (
  <View
    className="flex-row border-t border-border bg-background pt-2"
    style={{ paddingBottom: insets.bottom }}>
    {state.routes.map((route, index) => {
      const tab = tabs[route.name];
      const isActive = state.index === index;
      const openTab = (): void => {
        const event = emitter.emit({
          type: 'tabPress',
          target: route.key,
          canPreventDefault: true,
        });
        if (isActive || event.defaultPrevented) return;
        playSelectionHaptic();
        navigateToTab(route.key);
      };
      return (
        <Pressable
          key={route.key}
          accessibilityRole="tab"
          accessibilityState={{ selected: isActive }}
          onPress={openTab}
          className="flex-1 items-center gap-1 pb-1">
          <View
            className={cn(
              'h-8 w-14 items-center justify-center rounded-full',
              isActive && 'bg-muted',
            )}>
            <Icon
              as={tab.icon}
              size="lg"
              className={isActive ? 'text-foreground' : 'text-muted-foreground'}
            />
          </View>
          <Text
            variant="label"
            weight={isActive ? 'semibold' : undefined}
            className={isActive ? undefined : 'text-muted-foreground'}>
            {tab.label}
          </Text>
        </Pressable>
      );
    })}
  </View>
);
