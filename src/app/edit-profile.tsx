import { router } from 'expo-router';

import { Placeholder } from '@/components/skeleton/Placeholder';
import { SheetHeader } from '@/primitives/Header';
import { Screen } from '@/primitives/Screen';

const EditProfile = () => (
  <Screen header={<SheetHeader title="Edit profile" onSave={() => router.back()} />}>
    <Placeholder label="Photo, name, about, bio, skills, interests" className="h-96" />
  </Screen>
);

export default EditProfile;
