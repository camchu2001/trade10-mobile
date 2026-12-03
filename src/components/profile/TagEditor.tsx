import Plus from 'lucide-react-native/icons/plus';
import { useState } from 'react';
import { View } from 'react-native';

import { Button, ButtonText } from '@/primitives/Button';
import { Chip } from '@/primitives/Chip';
import { Dialog } from '@/primitives/Dialog';
import { Input } from '@/primitives/Input';
import { Text } from '@/primitives/Text';

type TagEditorProps = {
  label: string;
  // One tag's name, e.g. "skill": the add chip says "Add skill".
  noun: string;
  tags: string[];
  onChange: (tags: string[]) => void;
};

// Tags you can remove (×) and add to through a small pop-up (Edit profile's skills, interests).
export const TagEditor = ({ label, noun, tags, onChange }: TagEditorProps) => {
  const [isAdding, setIsAdding] = useState(false);
  const [newTag, setNewTag] = useState('');
  // The tag already on the list that matches what was typed, shown as an error.
  const [takenTag, setTakenTag] = useState('');

  const openAdd = (): void => {
    setNewTag('');
    setTakenTag('');
    setIsAdding(true);
  };
  const changeNewTag = (text: string): void => {
    setNewTag(text);
    setTakenTag('');
  };
  const add = (): void => {
    const tag = newTag.trim();
    const existing = tags.find((item) => item.toLowerCase() === tag.toLowerCase());
    if (existing) {
      setTakenTag(existing);
      return;
    }
    onChange([...tags, tag]);
    setIsAdding(false);
  };

  return (
    <View className="gap-2">
      <Text variant="label">{label}</Text>
      <View className="flex-row flex-wrap gap-2">
        {tags.map((tag) => (
          <Chip
            key={tag}
            label={tag}
            ticksOnTap
            onRemove={() => onChange(tags.filter((item) => item !== tag))}
          />
        ))}
        <Chip label={`Add ${noun}`} icon={Plus} onPress={openAdd} />
      </View>
      <Dialog
        visible={isAdding}
        title={`Add ${noun}`}
        message={`Type one ${noun}. It shows on your profile.`}
        onClose={() => setIsAdding(false)}>
        <Input
          autoFocus
          accessibilityLabel={`New ${noun}`}
          placeholder="e.g., Photography"
          value={newTag}
          onChangeText={changeNewTag}
          error={takenTag ? `${takenTag} is already added.` : undefined}
          onSubmitEditing={newTag.trim() ? add : undefined}
        />
        <Button size="lg" disabled={!newTag.trim()} onPress={add}>
          <ButtonText>Add</ButtonText>
        </Button>
        <Button variant="secondary" size="lg" onPress={() => setIsAdding(false)}>
          <ButtonText>Cancel</ButtonText>
        </Button>
      </Dialog>
    </View>
  );
};
