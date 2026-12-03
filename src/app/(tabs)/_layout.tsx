import { Tabs } from 'expo-router';
import { useReducedMotion } from 'react-native-reanimated';

import { TabBar } from '@/components/navigation/TabBar';

// Tabs cross-fade when you switch them, unless the phone's Reduce Motion is on.
const TabsLayout = () => {
  const isReduceMotionOn = useReducedMotion();

  return (
    <Tabs
      tabBar={(props) => <TabBar {...props} />}
      screenOptions={{ headerShown: false, animation: isReduceMotionOn ? 'none' : 'fade' }}>
      <Tabs.Screen name="(home)" />
      <Tabs.Screen name="sessions" />
      <Tabs.Screen name="community" />
      <Tabs.Screen name="profile" />
    </Tabs>
  );
};

export default TabsLayout;
