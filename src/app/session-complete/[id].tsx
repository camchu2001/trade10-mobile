import { router } from 'expo-router';

import { Placeholder } from '@/components/skeleton/Placeholder';
import { Button, ButtonText } from '@/primitives/Button';
import { Screen } from '@/primitives/Screen';
import { SuccessHeader } from '@/primitives/SuccessHeader';

const SessionComplete = () => (
  <Screen>
    <SuccessHeader
      title="Session complete"
      message="15 minutes with Lucía · Spanish conversation"
    />
    <Placeholder label="Stars, feedback for Lucía" className="h-40" />
    <Button size="lg" onPress={() => router.dismissTo('/sessions')}>
      <ButtonText>Submit</ButtonText>
    </Button>
    <Button variant="secondary" size="lg" onPress={() => router.dismissTo('/sessions')}>
      <ButtonText>Skip</ButtonText>
    </Button>
  </Screen>
);

export default SessionComplete;
