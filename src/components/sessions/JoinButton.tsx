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

// Every Join button goes through here: it opens "Get ready" (camera and mic check),
// or says why you can't join (e.g. not enough credit).
export const JoinButton = ({ bookingId, size, label, sessionTitle }: JoinButtonProps) => {
  const [problem, setProblem] = useState('');
  const [isProblemOpen, setIsProblemOpen] = useState(false);

  const join = (): void => {
    const { bookings } = useDemoStore.getState();
    const booking = bookings.find((item) => item.id === bookingId);
    const joinProblem = getJoinProblem(booking, bookings);
    if (joinProblem) {
      setProblem(joinProblem);
      setIsProblemOpen(true);
      return;
    }
    router.push({ pathname: '/join/[id]', params: { id: bookingId } });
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
