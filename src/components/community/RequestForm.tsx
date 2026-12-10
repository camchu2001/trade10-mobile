import { useState } from 'react';

import { ChoiceChips } from '@/components/common/ChoiceChips';
import { lengths, topics } from '@/data/sessions';
import type { CommunityRequest, Length, Level, Topic } from '@/data/types';
import { Button, ButtonText } from '@/primitives/Button';
import { Header } from '@/primitives/Header';
import { Input, TextArea } from '@/primitives/Input';
import { Screen } from '@/primitives/Screen';
import { Text } from '@/primitives/Text';

const levels: Level[] = ['Beginner', 'Intermediate', 'Advanced'];

type RequestFields = Omit<CommunityRequest, 'id' | 'authorId' | 'postedAt'>;

type RequestFormProps = {
  title: string;
  intro?: string;
  submitLabel: string;
  startValues: Omit<RequestFields, 'title'>;
  onSubmit: (fields: RequestFields) => void;
};

// The request form (New request, Edit request). Skill and need must be filled in.
export const RequestForm = ({
  title,
  intro,
  submitLabel,
  startValues,
  onSubmit,
}: RequestFormProps) => {
  const [skill, setSkill] = useState(startValues.skill);
  const [need, setNeed] = useState(startValues.need);
  const [feedback, setFeedback] = useState(startValues.feedback);
  const [topic, setTopic] = useState<Topic>(startValues.topic);
  const [level, setLevel] = useState<Level>(startValues.level);
  const [length, setLength] = useState<Length>(startValues.length);
  const [isShowingErrors, setIsShowingErrors] = useState(false);

  const submit = (): void => {
    if (!skill.trim() || !need.trim()) {
      setIsShowingErrors(true);
      return;
    }
    onSubmit({
      topic,
      skill: skill.trim(),
      title: `Feedback on my ${skill.trim()}`,
      need: need.trim(),
      feedback: feedback.trim(),
      level,
      length,
    });
  };

  return (
    <Screen
      header={<Header title={title} />}
      footer={
        <Button size="lg" onPress={submit}>
          <ButtonText>{submitLabel}</ButtonText>
        </Button>
      }>
      {intro ? <Text className="text-muted-foreground">{intro}</Text> : null}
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
        label="What feedback do you want? (optional)"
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
