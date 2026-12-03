import { router } from 'expo-router';

import { Placeholder } from '@/components/skeleton/Placeholder';
import { Button, ButtonText } from '@/primitives/Button';
import { Header } from '@/primitives/Header';
import { ListRow } from '@/primitives/ListRow';
import { Screen } from '@/primitives/Screen';

const BookedSessionDetails = () => (
  <Screen header={<Header title="Session details" />}>
    <Placeholder label="Booked · Today, 4:30 PM, title" className="h-16" />
    <ListRow title="Lucía Gómez" subtitle="4.8 (52)" onPress={() => router.push('/teacher/2')} />
    <Placeholder label="Lengths, your notes for Lucía" className="h-40" />
    <Button size="lg" onPress={() => router.push('/call/1')}>
      <ButtonText>Join video call</ButtonText>
    </Button>
    <Placeholder label="Cancel booking: pop-up in 2c" className="h-12" />
  </Screen>
);

export default BookedSessionDetails;
