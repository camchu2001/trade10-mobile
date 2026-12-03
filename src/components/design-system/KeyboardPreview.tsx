import { useState } from 'react';
import { View } from 'react-native';

import { Button, ButtonText } from '@/primitives/Button';
import { Dialog } from '@/primitives/Dialog';
import { TextArea } from '@/primitives/Input';
import { Switch } from '@/primitives/Switch';

type KeyboardPreviewProps = { hasFooter: boolean; onFooterChange: (hasFooter: boolean) => void };

// Try the keyboard: a text box at the bottom of the page, an optional pinned footer, and a
// pop-up with a text box.
export const KeyboardPreview = ({ hasFooter, onFooterChange }: KeyboardPreviewProps) => {
  const [note, setNote] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const closeDialog = (): void => setIsDialogOpen(false);

  return (
    <View className="gap-3">
      <Switch label="Pinned button at the bottom" value={hasFooter} onChange={onFooterChange} />
      <TextArea
        label="Tap to type: this box scrolls above the keyboard"
        placeholder="e.g., my fretting-hand position"
        value={note}
        onChangeText={setNote}
      />
      <Button variant="secondary" onPress={() => setIsDialogOpen(true)}>
        <ButtonText>Pop-up with a text box</ButtonText>
      </Button>
      <Dialog
        visible={isDialogOpen}
        title="Report Lucía"
        message="Tell us what happened. Lucía won't see this."
        onClose={closeDialog}>
        <TextArea placeholder="Add details" />
        <Button size="lg" onPress={closeDialog}>
          <ButtonText>Send report</ButtonText>
        </Button>
        <Button variant="secondary" size="lg" onPress={closeDialog}>
          <ButtonText>Cancel</ButtonText>
        </Button>
      </Dialog>
    </View>
  );
};
