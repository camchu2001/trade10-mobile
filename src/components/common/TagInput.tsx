import Plus from 'lucide-react-native/icons/plus';
import { useState } from 'react';
import { View } from 'react-native';

import { getTagSuggestions, readTag } from '@/lib/tags';
import { Button, ButtonText } from '@/primitives/Button';
import { Chip } from '@/primitives/Chip';
import { FieldLabel, Input } from '@/primitives/Input';
import { Text } from '@/primitives/Text';

const maxTags = 5;

type TagFix = { from: string; to: string };

type TagInputProps = {
  label: string;
  tags: string[];
  onChange: (tags: string[]) => void;
  // What's typed but not a tag yet. The form keeps it, so its submit button can add it too.
  draft: string;
  onDraftChange: (text: string) => void;
  error?: string;
  isRequired?: boolean;
};

// Type a tag and press return (or a comma) to add it. Known tags are suggested as you type,
// and a typo is fixed when it's added ("pyhton" → Python), with a way to keep what you typed.
export const TagInput = ({
  label,
  tags,
  onChange,
  draft,
  onDraftChange,
  error,
  isRequired,
}: TagInputProps) => {
  // The added tag that matches what was typed, shown as an error.
  const [takenTag, setTakenTag] = useState('');
  const [fix, setFix] = useState<TagFix | null>(null);
  const isFull = tags.length >= maxTags;
  const suggestions = isFull ? [] : getTagSuggestions(draft, tags);

  const add = (text: string): void => {
    const result = readTag(text, tags);
    if (!result) return;
    if ('takenTag' in result) {
      setTakenTag(result.takenTag);
      return;
    }
    onChange([...tags, result.tag]);
    onDraftChange('');
    setFix(result.fixedFrom ? { from: result.fixedFrom, to: result.tag } : null);
  };
  const changeDraft = (text: string): void => {
    setTakenTag('');
    setFix(null);
    if (text.endsWith(',')) {
      onDraftChange(text.slice(0, -1));
      add(text.slice(0, -1));
      return;
    }
    onDraftChange(text);
  };
  const remove = (tag: string): void => {
    onChange(tags.filter((item) => item !== tag));
    setTakenTag('');
    setFix(null);
  };
  const keepTyped = (): void => {
    if (!fix) return;
    onChange(tags.map((tag) => (tag === fix.to ? fix.from : tag)));
    setFix(null);
  };

  return (
    <View className="gap-2">
      <FieldLabel isRequired={isRequired}>{label}</FieldLabel>
      <Text variant="body-small" className="text-muted-foreground">
        {`Press return after each tag. Up to ${maxTags}.`}
      </Text>
      {tags.length > 0 ? (
        <View className="flex-row flex-wrap gap-2">
          {tags.map((tag) => (
            <Chip
              key={tag}
              label={tag}
              variant="selected"
              ticksOnTap
              onRemove={() => remove(tag)}
            />
          ))}
        </View>
      ) : null}
      {isFull ? (
        <Text variant="body-small" className="text-muted-foreground">
          {`That's ${maxTags} tags, the most you can add.`}
        </Text>
      ) : (
        <Input
          accessibilityLabel="Add a tag"
          placeholder={tags.length === 0 ? 'e.g., guitar, Spanish, sourdough' : 'Add another tag'}
          autoCorrect={false}
          maxLength={30}
          value={draft}
          onChangeText={changeDraft}
          // Return adds the tag and keeps the keyboard up for the next; empty, it closes it.
          submitBehavior={draft.trim() ? 'submit' : 'blurAndSubmit'}
          onSubmitEditing={() => add(draft)}
          error={takenTag ? `${takenTag} is already added.` : error}
        />
      )}
      {suggestions.length > 0 ? (
        <View className="flex-row flex-wrap gap-2">
          {suggestions.map((tag) => (
            <Chip
              key={tag}
              label={tag}
              accessibilityLabel={`Add ${tag}`}
              icon={Plus}
              ticksOnTap
              onPress={() => add(tag)}
            />
          ))}
        </View>
      ) : null}
      {fix ? (
        <View className="flex-row flex-wrap items-center gap-x-2">
          <Text variant="body-small" className="text-muted-foreground">
            {`Changed “${fix.from}” to ${fix.to}.`}
          </Text>
          <Button variant="ghost" size="sm" className="px-0" onPress={keepTyped}>
            <ButtonText>{`Keep “${fix.from}”`}</ButtonText>
          </Button>
        </View>
      ) : null}
    </View>
  );
};
