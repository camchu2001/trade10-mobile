import { Stack } from 'expo-router';

// Home and Search share this stack, so Search keeps the tab bar.
const HomeLayout = () => <Stack screenOptions={{ headerShown: false }} />;

export default HomeLayout;
