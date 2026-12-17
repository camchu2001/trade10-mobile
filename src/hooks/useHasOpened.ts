import { type NativeStackNavigationProp, useNavigation } from 'expo-router';
import type { ParamListBase } from 'expo-router/react-navigation';
import { useEffect, useState } from 'react';

// True once this page has finished sliding or fading in.
export const useHasOpened = (): boolean => {
  const navigation = useNavigation<NativeStackNavigationProp<ParamListBase>>();
  const [hasOpened, setHasOpened] = useState(false);
  useEffect(() => navigation.addListener('transitionEnd', () => setHasOpened(true)), [navigation]);
  return hasOpened;
};
