import type { BookingNotes } from '@/data/types';
import { Input, TextArea } from '@/primitives/Input';
import { Text } from '@/primitives/Text';

type BookingNotesFieldsProps = { notes: BookingNotes; onChange: (notes: BookingNotes) => void };

// The three questions for your teacher, on Book and Edit notes.
export const BookingNotesFields = ({ notes, onChange }: BookingNotesFieldsProps) => (
  <>
    <Text variant="body-small" className="text-muted-foreground">
      All optional. Your teacher reads them before the call.
    </Text>
    <Input
      label="What skill are you practicing?"
      placeholder="e.g., what you're working on now"
      value={notes.practicing}
      onChangeText={(practicing) => onChange({ ...notes, practicing })}
    />
    <TextArea
      label="What specifically do you need help with?"
      placeholder="e.g., where you get stuck"
      value={notes.needHelp}
      onChangeText={(needHelp) => onChange({ ...notes, needHelp })}
    />
    <TextArea
      label="What would you like the teacher to observe or give feedback on?"
      placeholder="e.g., what they should watch for"
      value={notes.feedback}
      onChangeText={(feedback) => onChange({ ...notes, feedback })}
    />
  </>
);
