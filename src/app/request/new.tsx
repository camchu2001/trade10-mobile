import { router, useLocalSearchParams } from 'expo-router';

import { RequestForm } from '@/components/community/RequestForm';
import { topics } from '@/data/sessions';
import { useDemoStore } from '@/store/demoStore';

// Starts with the topic picked in Community (?topic=Coding) as its first tag (none for Other).
const NewRequest = () => {
  const postRequest = useDemoStore((state) => state.postRequest);
  const params = useLocalSearchParams<{ topic?: string }>();
  const topic = topics.find((item) => item === params.topic);

  return (
    <RequestForm
      title="New request"
      intro="Can't find the right teacher? Describe what you need and let teachers come to you."
      submitLabel="Post request"
      startValues={{
        topic: topic ?? 'Other',
        tags: topic && topic !== 'Other' ? [topic] : [],
        title: '',
        need: '',
        feedback: '',
        level: 'Beginner',
        length: 15,
      }}
      onSubmit={(request) => {
        const id = postRequest(request);
        router.replace({ pathname: '/request/published', params: { id } });
      }}
    />
  );
};

export default NewRequest;
