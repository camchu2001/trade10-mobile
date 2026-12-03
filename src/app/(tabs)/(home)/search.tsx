import { router } from 'expo-router';

import { Placeholder } from '@/components/skeleton/Placeholder';
import { Header } from '@/primitives/Header';
import { ListRow } from '@/primitives/ListRow';
import { Screen } from '@/primitives/Screen';

const SearchResults = () => (
  <Screen header={<Header title="Search" />}>
    <Placeholder label="Search box, Sessions / Teachers tabs, filters" className="h-36" />
    <ListRow
      title="Beginner guitar chords"
      subtitle="with Jordan Lee · Beginner"
      onPress={() => router.push('/session/1')}
    />
    <ListRow
      title="Fingerstyle basics"
      subtitle="with Sam Rivera · Intermediate"
      onPress={() => router.push('/session/2')}
    />
    <Placeholder label="More results" className="h-16" />
  </Screen>
);

export default SearchResults;
