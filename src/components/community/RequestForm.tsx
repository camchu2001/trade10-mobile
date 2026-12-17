import { useState } from 'react';

import { ChoiceChips } from '@/components/common/ChoiceChips';
import { TagInput } from '@/components/common/TagInput';
import { lengths, topics } from '@/data/sessions';
import type { CommunityRequest, Length, Level, Topic } from '@/data/types';
import { getTagTopic, readTag } from '@/lib/tags';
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
  startValues: RequestFields;
  onSubmit: (fields: RequestFields) => void;
};

// The request form (New request, Edit request). Title, need and at least one tag must be filled in.
// "Shows under" follows the tags until you pick a skill yourself.
export const RequestForm = ({
  title,
  intro,
  submitLabel,
  startValues,
  onSubmit,
}: RequestFormProps) => {
  const [requestTitle, setRequestTitle] = useState(startValues.title);
  const [need, setNeed] = useState(startValues.need);
  const [feedback, setFeedback] = useState(startValues.feedback);
  const [tags, setTags] = useState(startValues.tags);
  const [tagDraft, setTagDraft] = useState('');
  const [level, setLevel] = useState<Level>(startValues.level);
  const [length, setLength] = useState<Length>(startValues.length);
  const [isShowingErrors, setIsShowingErrors] = useState(false);
  // Edit keeps a skill picked by hand before (one the tags wouldn't pick).
  const [pickedTopic, setPickedTopic] = useState<Topic | null>(
    getTagTopic(startValues.tags) === startValues.topic ? null : startValues.topic,
  );
  const shownTopic = pickedTopic ?? getTagTopic(tags);

  const submit = (): void => {
    // A tag still in the box counts, as if return was pressed.
    const draftTag = readTag(tagDraft, tags);
    const allTags = draftTag && 'tag' in draftTag ? [...tags, draftTag.tag] : tags;
    setTags(allTags);
    setTagDraft('');
    if (!requestTitle.trim() || !need.trim() || allTags.length === 0) {
      setIsShowingErrors(true);
      return;
    }
    onSubmit({
      topic: pickedTopic ?? getTagTopic(allTags),
      tags: allTags,
      title: requestTitle.trim(),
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
        label="Title"
        isRequired
        placeholder="e.g., Help me roast a turkey"
        value={requestTitle}
        onChangeText={setRequestTitle}
        error={isShowingErrors && !requestTitle.trim() ? 'Add a title.' : undefined}
      />
      <TagInput
        label="Tags"
        isRequired
        tags={tags}
        onChange={setTags}
        draft={tagDraft}
        onDraftChange={setTagDraft}
        error={isShowingErrors && tags.length === 0 ? 'Add at least one tag.' : undefined}
      />
      <ChoiceChips
        label="Shows under"
        options={topics}
        isPicked={(item) => item === shownTopic}
        onPress={setPickedTopic}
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
      <TextArea
        label="What do you need help with?"
        isRequired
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
    </Screen>
  );
};
