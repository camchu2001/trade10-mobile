import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';

import { GoneScreen } from '@/components/common/GoneScreen';
import { BookingNotesFields } from '@/components/sessions/BookingNotesFields';
import { SheetHeader } from '@/primitives/Header';
import { Screen } from '@/primitives/Screen';
import { useDemoStore } from '@/store/demoStore';

// Change your notes for the teacher on a booked session, filled in with what you wrote.
const EditBookingNotes = () => {
  const { id } = useLocalSearchParams<{ id: string }>();
  const booking = useDemoStore((state) => state.bookings.find((item) => item.id === id));
  const updateBookingNotes = useDemoStore((state) => state.updateBookingNotes);
  const [notes, setNotes] = useState(booking?.notes);

  if (!booking || !notes) {
    return <GoneScreen title="Edit notes" message="This session isn't available" />;
  }

  const save = (): void => {
    updateBookingNotes(booking.id, notes);
    router.back();
  };

  return (
    <Screen header={<SheetHeader title="Edit notes" onSave={save} />}>
      <BookingNotesFields notes={notes} onChange={setNotes} />
    </Screen>
  );
};

export default EditBookingNotes;
