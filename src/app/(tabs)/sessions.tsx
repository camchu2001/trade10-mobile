import { router } from 'expo-router';

import { Placeholder } from '@/components/skeleton/Placeholder';
import { Button, ButtonText } from '@/primitives/Button';
import { ListRow } from '@/primitives/ListRow';
import { PageTitle } from '@/primitives/PageTitle';
import { Screen } from '@/primitives/Screen';

const MySessions = () => (
  <Screen>
    <PageTitle title="My Sessions" />
    <Placeholder label="Upcoming / Past, list / calendar switch" className="h-10" />
    <ListRow
      title="Spanish conversation"
      subtitle="with Lucía · Today, 4:30 PM"
      onPress={() => router.push('/booking/1')}
      action={
        <Button size="sm" onPress={() => router.push('/call/1')}>
          <ButtonText>Join</ButtonText>
        </Button>
      }
    />
    <ListRow
      title="Beginner guitar chords"
      subtitle="with Jordan · Tue, 10:00 AM"
      onPress={() => router.push('/booking/2')}
      action={
        <Button size="sm" onPress={() => router.push('/call/2')}>
          <ButtonText>Join</ButtonText>
        </Button>
      }
    />
    <Placeholder label="Past sessions and calendar view" className="h-32" />
  </Screen>
);

export default MySessions;
