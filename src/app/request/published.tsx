import { router, useLocalSearchParams } from 'expo-router';

import { GoneScreen } from '@/components/common/GoneScreen';
import { RequestCard } from '@/components/community/RequestCard';
import { Button, ButtonText } from '@/primitives/Button';
import { Screen } from '@/primitives/Screen';
import { SuccessHeader } from '@/primitives/SuccessHeader';
import { useDemoStore } from '@/store/demoStore';

const RequestPublished = () => {
  const { id } = useLocalSearchParams<{ id: string }>();
  const request = useDemoStore((state) => state.requests.find((item) => item.id === id));

  if (!request) {
    return <GoneScreen title="Request" message="This request isn't available" />;
  }

  return (
    <Screen>
      <SuccessHeader
        title="Your request is live"
        topic={request.topic}
        message="Teachers with this skill can now see it and offer to help."
      />
      <RequestCard request={request} />
      <Button
        size="lg"
        className="mt-3"
        onPress={() => router.dismissTo({ pathname: '/community', params: { show: 'mine' } })}>
        <ButtonText>See your requests</ButtonText>
      </Button>
      <Button variant="secondary" size="lg" onPress={() => router.dismissTo('/community')}>
        <ButtonText>Back to Community</ButtonText>
      </Button>
    </Screen>
  );
};

export default RequestPublished;
