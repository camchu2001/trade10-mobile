import { router } from 'expo-router';

import { Placeholder } from '@/components/skeleton/Placeholder';
import { Button, ButtonText } from '@/primitives/Button';
import { Screen } from '@/primitives/Screen';
import { SuccessHeader } from '@/primitives/SuccessHeader';

const RequestPublished = () => (
  <Screen>
    <SuccessHeader
      title="Your request is live"
      message="Teachers with this skill can now see it and offer to help."
    />
    <Placeholder label="Your request card" className="h-36" />
    <Button size="lg" onPress={() => router.dismissTo('/community')}>
      <ButtonText>Back to Community</ButtonText>
    </Button>
  </Screen>
);

export default RequestPublished;
