import { router } from 'expo-router';

import { Placeholder } from '@/components/skeleton/Placeholder';
import { SheetHeader } from '@/primitives/Header';
import { Screen } from '@/primitives/Screen';

const NewSessionOffer = () => (
  <Screen header={<SheetHeader title="New session offer" onSave={() => router.back()} />}>
    <Placeholder
      label="Title, skill, about, what you'll learn, level, lengths 15 / 30 / 45"
      className="h-96"
    />
  </Screen>
);

export default NewSessionOffer;
