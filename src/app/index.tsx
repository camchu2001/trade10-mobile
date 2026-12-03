import { StyleSheet, Text, View } from 'react-native';

const Home = () => (
  <View style={styles.container}>
    <Text style={styles.title}>Trade10</Text>
    <Text style={styles.subtitle}>Scaffold is running. Screens from Figma come next.</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    padding: 24,
    backgroundColor: '#FFFFFF',
  },
  title: {
    fontSize: 34,
    fontWeight: '700',
    color: '#111111',
  },
  subtitle: {
    fontSize: 16,
    color: '#60646C',
    textAlign: 'center',
  },
});

export default Home;
