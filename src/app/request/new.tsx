import { router } from 'expo-router';

import { Placeholder } from '@/components/skeleton/Placeholder';
import { Button, ButtonText } from '@/primitives/Button';
import { Header } from '@/primitives/Header';
import { Screen } from '@/primitives/Screen';

const NewRequest = () => (
  <Screen
    header={<Header title="New request" />}
    footer={
      <Button size="lg" onPress={() => router.replace('/request/published')}>
        <ButtonText>Post request</ButtonText>
      </Button>
    }>
    <Placeholder label="Skill, what you need, feedback, level, length" className="h-96" />
  </Screen>
);

export default NewRequest;
