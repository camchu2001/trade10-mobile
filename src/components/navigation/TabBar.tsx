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

// The floating white tab bar: the tab you're on is an ink pill with its name; the others show
// only their icon (screen readers still hear the name).
export const TabBar = ({ state, emitter, navigateToTab, insets }: BottomTabBarProps) => (
  <View className="bg-background px-5 pt-2" style={{ paddingBottom: insets.bottom }}>
    <View className="mb-2 flex-row items-center justify-between rounded-full border border-border bg-surface p-1.5 shadow-soft">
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
            accessibilityLabel={tab.label}
            accessibilityState={{ selected: isActive }}
            onPress={openTab}
            className={cn(
              'h-11 flex-row items-center justify-center gap-1.5 rounded-full',
              isActive ? 'shrink bg-primary px-4' : 'w-14',
            )}>
            <Icon
              as={tab.icon}
              className={isActive ? 'text-primary-foreground' : 'text-muted-foreground'}
            />
            {isActive ? (
              <Text
                variant="body-small"
                weight="semibold"
                numberOfLines={1}
                className="shrink text-primary-foreground">
                {tab.label}
              </Text>
            ) : null}
          </Pressable>
        );
      })}
    </View>
  </View>
);
