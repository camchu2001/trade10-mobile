import { router } from 'expo-router';
import Clock from 'lucide-react-native/icons/clock';

import { Button, ButtonIcon, ButtonText } from '@/primitives/Button';

// The "45 min credit" pill: opens Credits. The real CreditPill, with the live balance, comes in 2d.
export const CreditLink = () => (
  <Button variant="secondary" size="sm" onPress={() => router.push('/credits')}>
    <ButtonIcon as={Clock} />
    <ButtonText>45 min credit</ButtonText>
  </Button>
);
