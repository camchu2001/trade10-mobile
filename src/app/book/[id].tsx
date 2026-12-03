import { router } from 'expo-router';

import { Placeholder } from '@/components/skeleton/Placeholder';
import { Button, ButtonText } from '@/primitives/Button';
import { Header } from '@/primitives/Header';
import { Screen } from '@/primitives/Screen';

const BookSession = () => (
  <Screen
    header={<Header title="Book a session" />}
    footer={
      <Button size="lg" onPress={() => router.replace('/booking-confirmed')}>
        <ButtonText>Confirm booking</ButtonText>
      </Button>
    }>
    <Placeholder label="Session summary" className="h-14" />
    <Placeholder label="Pick a length, pick a time, 3 note questions" className="h-80" />
  </Screen>
);

export default BookSession;
