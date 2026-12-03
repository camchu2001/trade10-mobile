import { router } from 'expo-router';

import { CreditLink } from '@/components/skeleton/CreditLink';
import { Placeholder } from '@/components/skeleton/Placeholder';
import { SearchLink } from '@/components/skeleton/SearchLink';
import { Avatar } from '@/primitives/Avatar';
import { Button, ButtonText } from '@/primitives/Button';
import { ListRow } from '@/primitives/ListRow';
import { PageTitle } from '@/primitives/PageTitle';
import { Screen } from '@/primitives/Screen';
import { Text } from '@/primitives/Text';

const Home = () => (
  <Screen>
    <PageTitle title="Trade10">
      <CreditLink />
      <Avatar size="sm" />
    </PageTitle>
    <Placeholder label="Greeting" className="h-10" />
    <SearchLink />
    <Placeholder label="Skill categories" className="h-16" />
    <Text variant="subhead" className="mt-3">
      Featured sessions
    </Text>
    <ListRow
      title="Beginner guitar chords"
      subtitle="Jordan · 15 · 30 min"
      onPress={() => router.push('/session/1')}
    />
    <Placeholder label="More featured sessions" className="h-14" />
    <Text variant="subhead" className="mt-3">
      Upcoming sessions
    </Text>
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
  </Screen>
);

export default Home;
