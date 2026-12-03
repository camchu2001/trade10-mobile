import { router } from 'expo-router';

import { Placeholder } from '@/components/skeleton/Placeholder';
import { Button, ButtonText } from '@/primitives/Button';
import { Screen } from '@/primitives/Screen';
import { SuccessHeader } from '@/primitives/SuccessHeader';

const BookingConfirmed = () => (
  <Screen>
    <SuccessHeader title="You're booked!" message="Jordan will see your notes before the call." />
    <Placeholder label="Booking card" className="h-20" />
    <Button size="lg" onPress={() => router.dismissTo('/sessions')}>
      <ButtonText>View in My Sessions</ButtonText>
    </Button>
    <Button variant="secondary" size="lg" onPress={() => router.dismissTo('/')}>
      <ButtonText>Back to Home</ButtonText>
    </Button>
  </Screen>
);

export default BookingConfirmed;
