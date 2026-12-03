import { Text, View } from 'react-native';

const Home = () => (
  <View className="flex-1 items-center justify-center gap-2 bg-background p-6">
    <Text className="font-sans-bold text-display text-foreground">Trade10</Text>
    <Text className="text-center font-sans-regular text-body text-muted-foreground">
      Design system is set up. Screens come next.
    </Text>
  </View>
);

export default Home;
