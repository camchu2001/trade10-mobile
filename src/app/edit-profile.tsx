import { router } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import { PersonAvatar } from '@/components/people/PersonAvatar';
import { TagEditor } from '@/components/profile/TagEditor';
import { ME } from '@/data/teachers';
import type { Profile } from '@/data/types';
import { SheetHeader } from '@/primitives/Header';
import { Input, TextArea } from '@/primitives/Input';
import { Screen } from '@/primitives/Screen';
import { useDemoStore } from '@/store/demoStore';

// Edits a copy of your profile; Save puts it in the store, Cancel drops it.
const EditProfile = () => {
  const profile = useDemoStore((state) => state.profile);
  const updateProfile = useDemoStore((state) => state.updateProfile);
  const [draft, setDraft] = useState(profile);
  const [isNameMissing, setIsNameMissing] = useState(false);

  const change = (changes: Partial<Profile>): void => setDraft({ ...draft, ...changes });
  const save = (): void => {
    if (!draft.name.trim()) {
      setIsNameMissing(true);
      return;
    }
    updateProfile({
      ...draft,
      name: draft.name.trim(),
      headline: draft.headline.trim(),
      bio: draft.bio.trim(),
      experience: draft.experience.trim(),
    });
    router.back();
  };

  return (
    <Screen header={<SheetHeader title="Edit profile" onSave={save} />}>
      <View className="items-center py-2">
        <PersonAvatar personId={ME} size="xl" />
      </View>
      <Input
        label="Name"
        isRequired
        value={draft.name}
        onChangeText={(name) => change({ name })}
        error={isNameMissing && !draft.name.trim() ? 'Add your name.' : undefined}
      />
      <Input
        label="About you"
        placeholder="e.g., Grad student · Northeastern"
        value={draft.headline}
        onChangeText={(headline) => change({ headline })}
      />
      <TextArea label="Bio" value={draft.bio} onChangeText={(bio) => change({ bio })} />
      <TagEditor
        label="Skills you can teach"
        noun="skill"
        tags={draft.skills}
        onChange={(skills) => change({ skills })}
      />
      <TextArea
        label="Experience"
        value={draft.experience}
        onChangeText={(experience) => change({ experience })}
      />
      <TagEditor
        label="Interests (what you want to learn)"
        noun="interest"
        tags={draft.interests}
        onChange={(interests) => change({ interests })}
      />
    </Screen>
  );
};

export default EditProfile;
