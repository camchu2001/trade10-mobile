import { router } from 'expo-router';

import { EmptyArt } from '@/components/common/EmptyArt';
import { Button, ButtonText } from '@/primitives/Button';
import { EmptyState } from '@/primitives/EmptyState';
import { Header } from '@/primitives/Header';
import { Screen } from '@/primitives/Screen';

type GoneScreenProps = { title: string; message: string; isLeaving?: boolean };

// A page whose session, booking or teacher no longer exists (canceled or blocked).
// `isLeaving` shows a blank page instead, while the page closes after your own change.
export const GoneScreen = ({ title, message, isLeaving = false }: GoneScreenProps) => (
  <Screen header={<Header title={title} />}>
    {isLeaving ? null : (
      <EmptyState
        art={<EmptyArt kind="sessions" />}
        title={message}
        message="It may have been canceled.">
        <Button onPress={() => router.dismissTo('/')}>
          <ButtonText>Back to Home</ButtonText>
        </Button>
      </EmptyState>
    )}
  </Screen>
);
