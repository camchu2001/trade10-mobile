import { router, useLocalSearchParams } from 'expo-router';

import { GoneScreen } from '@/components/common/GoneScreen';
import { RequestForm } from '@/components/community/RequestForm';
import { ME } from '@/data/teachers';
import { useDemoStore } from '@/store/demoStore';

// Your own request, filled in.
const EditRequest = () => {
  const { id } = useLocalSearchParams<{ id: string }>();
  const request = useDemoStore((state) => state.requests.find((item) => item.id === id));
  const updateRequest = useDemoStore((state) => state.updateRequest);

  if (!request || request.authorId !== ME) {
    return <GoneScreen title="Edit request" message="This request isn't available" />;
  }

  return (
    <RequestForm
      title="Edit request"
      submitLabel="Save changes"
      startValues={request}
      onSubmit={(changes) => {
        updateRequest(request.id, changes);
        router.back();
      }}
    />
  );
};

export default EditRequest;
