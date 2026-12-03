import { router } from 'expo-router';
import CircleSlash from 'lucide-react-native/icons/circle-slash';

import { Button, ButtonText } from '@/primitives/Button';
import { EmptyState } from '@/primitives/EmptyState';
import { Header } from '@/primitives/Header';
import { Screen } from '@/primitives/Screen';

type GoneScreenProps = { title: string; message: string; isLeaving?: boolean };

// A page whose session, booking or teacher no longer exists (cancelled, blocked or reset).
// `isLeaving` shows a blank page instead, while the page closes after your own change.
export const GoneScreen = ({ title, message, isLeaving = false }: GoneScreenProps) => (
  <Screen header={<Header title={title} />}>
    {isLeaving ? null : (
      <EmptyState
        icon={CircleSlash}
        title={message}
        message="It may have been cancelled, or the demo data was reset.">
        <Button onPress={() => router.dismissTo('/')}>
          <ButtonText>Back to Home</ButtonText>
        </Button>
      </EmptyState>
    )}
  </Screen>
);
