import {
  type PermissionResponse,
  useCameraPermissions,
  useMicrophonePermissions,
} from 'expo-camera';
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { Linking, View } from 'react-native';

import { GoneScreen } from '@/components/common/GoneScreen';
import { PersonAvatar } from '@/components/people/PersonAvatar';
import { SelfView } from '@/components/sessions/SelfView';
import { getTeacher, ME } from '@/data/teachers';
import { getFirstName } from '@/lib/format';
import { Button, ButtonText } from '@/primitives/Button';
import { Card } from '@/primitives/Card';
import { Header } from '@/primitives/Header';
import { Screen } from '@/primitives/Screen';
import { Switch } from '@/primitives/Switch';
import { Text } from '@/primitives/Text';
import { useDemoStore } from '@/store/demoStore';
import { getJoinProblem } from '@/store/selectors';

// Asks the phone again, or opens Settings once the phone won't ask anymore.
const askForAccess = async (request: () => Promise<PermissionResponse>): Promise<void> => {
  const response = await request();
  if (!response.granted && !response.canAskAgain) await Linking.openSettings();
};

// Before a call: the phone asks for the camera and mic (its own pop-ups, first time only),
// then you see yourself and pick mic and camera on or off. "Join now" takes the credit.
const GetReady = () => {
  const { id } = useLocalSearchParams<{ id: string }>();
  const bookings = useDemoStore((state) => state.bookings);
  const sessions = useDemoStore((state) => state.sessions);
  const joinCall = useDemoStore((state) => state.joinCall);
  const [camera, requestCamera] = useCameraPermissions();
  const [mic, requestMic] = useMicrophonePermissions();
  const [isCameraOn, setIsCameraOn] = useState(true);
  const [isMicOn, setIsMicOn] = useState(true);

  // Camera first, then mic, so the two pop-ups come one after the other.
  useEffect(() => {
    const ask = async (): Promise<void> => {
      await requestCamera();
      await requestMic();
    };
    void ask();
  }, [requestCamera, requestMic]);

  const booking = bookings.find((item) => item.id === id);
  const session = sessions.find((item) => item.id === booking?.sessionId);
  const person = booking ? getTeacher(booking.personId) : undefined;
  if (!booking || booking.status !== 'upcoming' || !session || !person) {
    return <GoneScreen title="Get ready" message="This session isn't available" />;
  }

  const hasCamera = camera?.granted === true;
  const hasMic = mic?.granted === true;
  const isAccessDenied = camera?.status === 'denied' || mic?.status === 'denied';
  const problem = getJoinProblem(booking, bookings);
  const costNote =
    booking.role === 'learner' && !booking.joinedAt
      ? `${booking.length} min come off your credit when you join.`
      : null;

  // A switch for something not allowed yet asks for it instead.
  const changeCamera = (value: boolean): void => {
    if (hasCamera) setIsCameraOn(value);
    else void askForAccess(requestCamera);
  };
  const changeMic = (value: boolean): void => {
    if (hasMic) setIsMicOn(value);
    else void askForAccess(requestMic);
  };
  const join = (): void => {
    if (!joinCall(booking.id)) return;
    router.replace({
      pathname: '/call/[id]',
      params: {
        id: booking.id,
        mic: isMicOn && hasMic ? 'on' : 'off',
        camera: isCameraOn && hasCamera ? 'on' : 'off',
      },
    });
  };

  return (
    <Screen
      header={<Header title="Get ready" />}
      footer={
        <View className="gap-2">
          {problem ? (
            <Text variant="body-small" className="text-center text-destructive-text">
              {problem}
            </Text>
          ) : costNote ? (
            <Text variant="body-small" className="text-center text-muted-foreground">
              {costNote}
            </Text>
          ) : null}
          <Button size="lg" disabled={problem !== null} onPress={join}>
            <ButtonText>Join now</ButtonText>
          </Button>
        </View>
      }>
      <SelfView
        isOn={isCameraOn && hasCamera}
        className="h-72 items-center justify-center gap-2 rounded-lg bg-call">
        {isCameraOn && hasCamera ? null : (
          <>
            <PersonAvatar personId={ME} size="xl" />
            <Text variant="body-small" className="text-primary-foreground">
              Camera is off
            </Text>
          </>
        )}
      </SelfView>
      <Text variant="title" className="mt-2">
        Ready to join?
      </Text>
      <Text className="text-muted-foreground">
        {session.title} with {getFirstName(person.name)} · {booking.length} min
      </Text>
      <Card className="gap-0 py-1">
        <Switch label="Microphone" value={isMicOn && hasMic} onChange={changeMic} />
        <Switch label="Camera" value={isCameraOn && hasCamera} onChange={changeCamera} />
      </Card>
      {isAccessDenied ? (
        <Text variant="body-small" className="text-muted-foreground">
          Camera or mic not allowed? Tap its switch to turn it on in Settings, or join without it.
        </Text>
      ) : null}
    </Screen>
  );
};

export default GetReady;
