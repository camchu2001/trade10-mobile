import { router } from 'expo-router';

import { Placeholder } from '@/components/skeleton/Placeholder';
import { Header } from '@/primitives/Header';
import { ListRow } from '@/primitives/ListRow';
import { Screen } from '@/primitives/Screen';
import { Text } from '@/primitives/Text';

const TeacherProfile = () => (
  <Screen header={<Header title="Teacher profile" />}>
    <Placeholder label="Photo, name, About / Availability, skills" className="h-64" />
    <Text variant="subhead" className="mt-3">
      Sessions offered
    </Text>
    <ListRow
      title="Beginner guitar chords"
      subtitle="15 · 30 min · Live 1-on-1 video"
      onPress={() => router.push('/session/1')}
    />
    <ListRow
      title="Strumming patterns"
      subtitle="15 · 30 min · Live 1-on-1 video"
      onPress={() => router.push('/session/3')}
    />
    <Placeholder label="Block user, Report user: pop-ups in 2c" className="h-12" />
  </Screen>
);

export default TeacherProfile;
