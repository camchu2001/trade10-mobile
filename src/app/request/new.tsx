import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';

import { ChoiceChips } from '@/components/common/ChoiceChips';
import { lengths, topics } from '@/data/sessions';
import type { Length, Level, Topic } from '@/data/types';
import { Button, ButtonText } from '@/primitives/Button';
import { Header } from '@/primitives/Header';
import { Input, TextArea } from '@/primitives/Input';
import { Screen } from '@/primitives/Screen';
import { Text } from '@/primitives/Text';
import { useDemoStore } from '@/store/demoStore';

const levels: Level[] = ['Beginner', 'Intermediate', 'Advanced'];

const NewRequest = () => {
  const postRequest = useDemoStore((state) => state.postRequest);
  const [skill, setSkill] = useState('');
  const [need, setNeed] = useState('');
  const [feedback, setFeedback] = useState('');
  const params = useLocalSearchParams<{ topic?: string }>();
  const [topic, setTopic] = useState<Topic>(
    () => topics.find((item) => item === params.topic) ?? 'Music',
  );
  const [level, setLevel] = useState<Level>('Beginner');
  const [length, setLength] = useState<Length>(15);
  const [isShowingErrors, setIsShowingErrors] = useState(false);

  const post = (): void => {
    if (!skill.trim() || !need.trim()) {
      setIsShowingErrors(true);
      return;
    }
    const id = postRequest({
      topic,
      skill: skill.trim(),
      title: `Feedback on my ${skill.trim()}`,
      need: need.trim(),
      feedback: feedback.trim(),
      level,
      length,
    });
    router.replace({ pathname: '/request/published', params: { id } });
  };

  return (
    <Screen
      header={<Header title="New request" />}
      footer={
        <Button size="lg" onPress={post}>
          <ButtonText>Post request</ButtonText>
        </Button>
      }>
      <Text className="text-muted-foreground">
        Can&apos;t find the right teacher? Describe what you need and let teachers come to you.
      </Text>
      <Input
        label="What skill do you want help with?"
        placeholder="e.g., sourdough shaping"
        value={skill}
        onChangeText={setSkill}
        error={isShowingErrors && !skill.trim() ? 'Add the skill you want help with.' : undefined}
      />
      <ChoiceChips
        label="Topic"
        options={topics}
        isPicked={(item) => item === topic}
        onPress={setTopic}
      />
      <TextArea
        label="What do you need help with?"
        placeholder="What are you working on? Where are you stuck?"
        value={need}
        onChangeText={setNeed}
        error={isShowingErrors && !need.trim() ? 'Say what you need help with.' : undefined}
      />
      <TextArea
        label="What feedback do you want?"
        placeholder="e.g., watch my technique and tell me what to fix"
        value={feedback}
        onChangeText={setFeedback}
      />
      <ChoiceChips
        label="Your level"
        options={levels}
        isPicked={(item) => item === level}
        onPress={setLevel}
      />
      <ChoiceChips
        label="Session length"
        options={lengths}
        isPicked={(item) => item === length}
        onPress={setLength}
        formatOption={(item) => `${item} min`}
      />
    </Screen>
  );
};

export default NewRequest;
