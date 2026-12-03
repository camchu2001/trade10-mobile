import { router } from 'expo-router';

import { Placeholder } from '@/components/skeleton/Placeholder';
import { Button, ButtonText } from '@/primitives/Button';
import { Header } from '@/primitives/Header';
import { ListRow } from '@/primitives/ListRow';
import { Screen } from '@/primitives/Screen';

const SessionDetails = () => (
  <Screen header={<Header title="Session details" />}>
    <Placeholder label="Photo, title" className="h-40" />
    <ListRow title="Jordan Lee" subtitle="4.9 (31)" onPress={() => router.push('/teacher/1')} />
    <Placeholder label="Lengths, about, what you'll learn, times" className="h-56" />
    <Button size="lg" onPress={() => router.push('/book/1')}>
      <ButtonText>Book this session</ButtonText>
    </Button>
  </Screen>
);

export default SessionDetails;
