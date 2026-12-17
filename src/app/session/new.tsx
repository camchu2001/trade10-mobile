import { router } from 'expo-router';
import { useState } from 'react';

import { ChoiceChips } from '@/components/common/ChoiceChips';
import { lengths, topics } from '@/data/sessions';
import type { Length, Level, Topic } from '@/data/types';
import { Button, ButtonText } from '@/primitives/Button';
import { Header } from '@/primitives/Header';
import { Input, TextArea } from '@/primitives/Input';
import { Screen } from '@/primitives/Screen';
import { useDemoStore } from '@/store/demoStore';

const levels: Level[] = ['Beginner', 'Intermediate', 'Advanced', 'All levels'];

// Create a session offer: it shows under "Sessions you teach" on Profile.
const NewSessionOffer = () => {
  const createOffer = useDemoStore((state) => state.createOffer);
  const [title, setTitle] = useState('');
  const [topic, setTopic] = useState<Topic>('Coding');
  const [about, setAbout] = useState('');
  const [learn, setLearn] = useState('');
  const [level, setLevel] = useState<Level>('Beginner');
  const [offeredLengths, setOfferedLengths] = useState<Length[]>([15, 30]);
  const [isShowingErrors, setIsShowingErrors] = useState(false);

  const toggleLength = (length: Length): void =>
    setOfferedLengths(
      offeredLengths.includes(length)
        ? offeredLengths.filter((item) => item !== length)
        : [...offeredLengths, length].sort((a, b) => a - b),
    );
  const save = (): void => {
    if (!title.trim() || !about.trim() || offeredLengths.length === 0) {
      setIsShowingErrors(true);
      return;
    }
    createOffer({
      title: title.trim(),
      topic,
      level,
      lengths: offeredLengths,
      about: about.trim(),
      learn: learn
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean),
    });
    // Back to Profile, even when opened from Home, so you see the new session.
    router.dismissTo('/profile');
  };

  return (
    <Screen
      header={<Header title="New session offer" />}
      footer={
        <Button size="lg" onPress={save}>
          <ButtonText>Create session</ButtonText>
        </Button>
      }>
      <Input
        label="Title"
        isRequired
        placeholder="e.g., Python list comprehensions"
        value={title}
        onChangeText={setTitle}
        error={isShowingErrors && !title.trim() ? 'Add a title.' : undefined}
      />
      <ChoiceChips
        label="Skill"
        options={topics}
        isPicked={(item) => item === topic}
        onPress={setTopic}
      />
      <TextArea
        label="About this session"
        isRequired
        placeholder="What will you do together?"
        value={about}
        onChangeText={setAbout}
        error={isShowingErrors && !about.trim() ? 'Say what the session is about.' : undefined}
      />
      <TextArea
        label="What they will learn (one per line)"
        placeholder={'e.g., Write a list comprehension\nAdd a filter'}
        value={learn}
        onChangeText={setLearn}
      />
      <ChoiceChips
        label="Level"
        options={levels}
        isPicked={(item) => item === level}
        onPress={setLevel}
      />
      <ChoiceChips
        label="Lengths you offer"
        isRequired
        options={lengths}
        isPicked={(item) => offeredLengths.includes(item)}
        canPickMany
        onPress={toggleLength}
        formatOption={(item) => `${item} min`}
        error={
          isShowingErrors && offeredLengths.length === 0 ? 'Pick at least one length.' : undefined
        }
      />
    </Screen>
  );
};

export default NewSessionOffer;
