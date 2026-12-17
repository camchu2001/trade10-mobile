import { BottomTabBarHeightCallbackContext, type BottomTabBarProps } from 'expo-router/tabs';
import type { LucideIcon } from 'lucide-react-native';
import Calendar from 'lucide-react-native/icons/calendar';
import House from 'lucide-react-native/icons/house';
import Plus from 'lucide-react-native/icons/plus';
import User from 'lucide-react-native/icons/user';
import Users from 'lucide-react-native/icons/users';
import { Fragment, useContext, useState } from 'react';
import { Pressable, View } from 'react-native';

import { CreateSheet } from '@/components/navigation/CreateSheet';
import { cn } from '@/lib/cn';
import { playSelectionHaptic } from '@/lib/haptics';
import { Button, ButtonIcon } from '@/primitives/Button';
import { Icon } from '@/primitives/Icon';
import { Text } from '@/primitives/Text';

const tabs: Record<string, { label: string; icon: LucideIcon }> = {
  '(home)': { label: 'Home', icon: House },
  sessions: { label: 'My Sessions', icon: Calendar },
  community: { label: 'Community', icon: Users },
  profile: { label: 'Profile', icon: User },
};

// The + sits in the middle, before this tab (Community).
const plusIndex = 2;

// The floating white tab bar: the tab you're on is an ink pill with its name; the others show
// only their icon (screen readers still hear the name). The + opens Ask for help / Teach a session.
export const TabBar = ({ state, emitter, navigateToTab, insets }: BottomTabBarProps) => {
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  // Tells the tab pages how tall this bar is, like the built-in tab bar does (Screen's keyboard bar uses it).
  const reportHeight = useContext(BottomTabBarHeightCallbackContext);
  return (
    <View
      className="bg-background px-5 pt-2"
      style={{ paddingBottom: insets.bottom }}
      onLayout={(event) => reportHeight?.(event.nativeEvent.layout.height)}>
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
            <Fragment key={route.key}>
              {index === plusIndex ? (
                <Button
                  size="icon"
                  accessibilityLabel="Ask for help or teach a session"
                  onPress={() => setIsCreateOpen(true)}>
                  <ButtonIcon as={Plus} size="lg" />
                </Button>
              ) : null}
              <Pressable
                accessibilityRole="tab"
                accessibilityLabel={tab.label}
                accessibilityState={{ selected: isActive }}
                onPress={openTab}
                className={cn(
                  'h-11 flex-row items-center justify-center gap-1.5 rounded-full',
                  isActive ? 'shrink bg-primary px-4' : 'w-11',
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
            </Fragment>
          );
        })}
      </View>
      <CreateSheet visible={isCreateOpen} onClose={() => setIsCreateOpen(false)} />
    </View>
  );
};
