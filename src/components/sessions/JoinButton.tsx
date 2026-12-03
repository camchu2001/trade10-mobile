import { router } from 'expo-router';
import { useState } from 'react';

import { Button, ButtonText } from '@/primitives/Button';
import { Dialog } from '@/primitives/Dialog';
import { useDemoStore } from '@/store/demoStore';
import { getJoinProblem } from '@/store/selectors';

type JoinButtonProps = {
  bookingId: string;
  size: 'sm' | 'lg';
  label: string;
  sessionTitle: string;
};

// Every Join button goes through here: it takes the credit and opens the call,
// or says why it can't (e.g. not enough credit).
export const JoinButton = ({ bookingId, size, label, sessionTitle }: JoinButtonProps) => {
  const joinCall = useDemoStore((state) => state.joinCall);
  const [problem, setProblem] = useState('');
  const [isProblemOpen, setIsProblemOpen] = useState(false);

  const join = (): void => {
    if (joinCall(bookingId)) {
      router.push({ pathname: '/call/[id]', params: { id: bookingId } });
      return;
    }
    const { bookings } = useDemoStore.getState();
    const booking = bookings.find((item) => item.id === bookingId);
    setProblem(getJoinProblem(booking, bookings) ?? "This session isn't available.");
    setIsProblemOpen(true);
  };
  const closeProblem = (): void => setIsProblemOpen(false);

  return (
    <>
      <Button size={size} accessibilityLabel={`${label}: ${sessionTitle}`} onPress={join}>
        <ButtonText>{label}</ButtonText>
      </Button>
      <Dialog
        visible={isProblemOpen}
        title="You can't join yet"
        message={problem}
        onClose={closeProblem}>
        <Button size="lg" onPress={closeProblem}>
          <ButtonText>OK</ButtonText>
        </Button>
      </Dialog>
    </>
  );
};
