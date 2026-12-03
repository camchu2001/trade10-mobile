import { Tabs } from 'expo-router';

import { TabBar } from '@/components/navigation/TabBar';

const TabsLayout = () => (
  <Tabs tabBar={(props) => <TabBar {...props} />} screenOptions={{ headerShown: false }}>
    <Tabs.Screen name="(home)" />
    <Tabs.Screen name="sessions" />
    <Tabs.Screen name="community" />
    <Tabs.Screen name="profile" />
  </Tabs>
);

export default TabsLayout;
