import { useCameraPermissions } from 'expo-camera';
import { router, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import type { LucideIcon } from 'lucide-react-native';
import Ban from 'lucide-react-native/icons/ban';
import Clock from 'lucide-react-native/icons/clock';
import Ellipsis from 'lucide-react-native/icons/ellipsis';
import Flag from 'lucide-react-native/icons/flag';
import Mic from 'lucide-react-native/icons/mic';
import MicOff from 'lucide-react-native/icons/mic-off';
import PhoneOff from 'lucide-react-native/icons/phone-off';
import Video from 'lucide-react-native/icons/video';
import VideoOff from 'lucide-react-native/icons/video-off';
import { useEffect, useState } from 'react';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { GoneScreen } from '@/components/common/GoneScreen';
import { PersonAvatar } from '@/components/people/PersonAvatar';
import { BlockReportDialogs, type SafetyStep } from '@/components/safety/BlockReportDialogs';
import { SelfView } from '@/components/sessions/SelfView';
import { getTeacher } from '@/data/teachers';
import { cn } from '@/lib/cn';
import { getFirstName } from '@/lib/format';
import { getTopicColor } from '@/lib/topicColors';
import { Button, ButtonIcon, ButtonText } from '@/primitives/Button';
import { Card } from '@/primitives/Card';
import { Chip } from '@/primitives/Chip';
import { Icon } from '@/primitives/Icon';
import { Text } from '@/primitives/Text';
import { useDemoStore } from '@/store/demoStore';

type CallControlProps = {
  icon: LucideIcon;
  label: string;
  isOn?: boolean;
  variant?: 'muted' | 'secondary';
  onPress: () => void;
};

// A round call button with its label underneath, light on the dark call background.
// `isOn` marks a toggle as switched on.
const CallControl = ({ icon, label, isOn, variant = 'muted', onPress }: CallControlProps) => (
  <View className="items-center gap-1">
    <Button
      variant={variant}
      size="icon"
      accessibilityLabel={label}
      accessibilityState={isOn === undefined ? undefined : { selected: isOn }}
      onPress={onPress}
      className={cn('size-14', variant === 'muted' && 'bg-primary-foreground/20')}>
      <ButtonIcon
        as={icon}
        size="md"
        className={variant === 'muted' ? 'text-primary-foreground' : undefined}
      />
    </Button>
    <Text variant="label" className="text-primary-foreground">
      {label}
    </Text>
  </View>
);

// "08:42 left", counted from when you joined.
const formatTimeLeft = (joinedAt: string, minutes: number, now: number): string => {
  const secondsLeft = Math.max(
    0,
    Math.round((Date.parse(joinedAt) + minutes * 60000 - now) / 1000),
  );
  const pad = (value: number): string => String(value).padStart(2, '0');
  return `${pad(Math.floor(secondsLeft / 60))}:${pad(secondsLeft % 60)} left`;
};

// Mic and camera start the way "Get ready" left them (?mic=off&camera=off).
const VideoCall = () => {
  const params = useLocalSearchParams<{ id: string; mic?: string; camera?: string }>();
  const booking = useDemoStore((state) => state.bookings.find((item) => item.id === params.id));
  const endCall = useDemoStore((state) => state.endCall);
  const [cameraPermission] = useCameraPermissions();
  const [now, setNow] = useState(() => Date.now());
  const [isMuted, setIsMuted] = useState(params.mic === 'off');
  const [isCameraOff, setIsCameraOff] = useState(params.camera === 'off');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [safetyStep, setSafetyStep] = useState<SafetyStep | null>(null);
  const person = booking ? getTeacher(booking.personId) : undefined;
  // Measured from the whole phone screen, so the top row clears the notch on this
  // full-screen page too.
  const insets = useSafeAreaInsets();

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);

  if (!booking?.joinedAt || !person) {
    return <GoneScreen title="Video call" message="This call isn't available" />;
  }

  const firstName = getFirstName(person.name);
  const ringColor = getTopicColor(person.topic);
  const end = (): void => {
    endCall(booking.id);
    router.replace({ pathname: '/session-complete/[id]', params: { id: booking.id } });
  };
  const openSafety = (step: SafetyStep): void => {
    setIsMenuOpen(false);
    setSafetyStep(step);
  };
  // After blocking, the call ends and you land on My Sessions (no rating).
  const leaveAfterBlock = (): void => {
    endCall(booking.id);
    router.dismissTo({ pathname: '/sessions', params: { tab: 'past' } });
  };

  return (
    <View
      className="flex-1 bg-call"
      style={{ paddingTop: insets.top, paddingBottom: insets.bottom }}>
      <StatusBar style="light" />
      <View className="flex-1 px-5 pt-4">
        <View className="z-10 flex-row items-center justify-center">
          <Chip
            variant="selected"
            icon={Clock}
            label={formatTimeLeft(booking.joinedAt, booking.length, now)}
            className="border-transparent bg-overlay"
          />
          <Button
            variant="muted"
            size="icon"
            accessibilityLabel="More options"
            onPress={() => setIsMenuOpen(!isMenuOpen)}
            className="absolute right-0 bg-overlay">
            <ButtonIcon as={Ellipsis} className="text-primary-foreground" />
          </Button>
          {isMenuOpen ? (
            <Card className="absolute right-0 top-12 gap-0 py-1">
              <Button
                variant="ghost"
                className="justify-start"
                onPress={() => openSafety('report')}>
                <ButtonIcon as={Flag} />
                <ButtonText weight="regular">Report user</ButtonText>
              </Button>
              <Button variant="ghost" className="justify-start" onPress={() => openSafety('block')}>
                <ButtonIcon as={Ban} />
                <ButtonText weight="regular">Block user</ButtonText>
              </Button>
            </Card>
          ) : null}
        </View>

        <View className="flex-1 items-center justify-center">
          <View className={cn('absolute size-56 rounded-full opacity-25', ringColor)} />
          <View className={cn('absolute size-48 rounded-full opacity-50', ringColor)} />
          <PersonAvatar personId={person.id} size="3xl" />
        </View>
        <View className="flex-row items-end justify-between pb-4">
          <View className="rounded-sm bg-overlay px-2 py-1">
            <Text variant="label" className="text-primary-foreground">
              {firstName} · {booking.role === 'learner' ? 'Teacher' : 'Learner'}
            </Text>
          </View>
          <SelfView
            isOn={!isCameraOff && cameraPermission?.granted === true}
            className="h-40 w-28 justify-end rounded-md border-2 border-primary-foreground/80 bg-primary-foreground/20 p-2">
            {isCameraOff ? (
              <Icon
                as={VideoOff}
                size="sm"
                className="mb-auto self-center text-primary-foreground"
              />
            ) : null}
            <Text variant="label" className="text-primary-foreground">
              You
            </Text>
          </SelfView>
        </View>
      </View>

      <View className="flex-row justify-center gap-8 bg-overlay py-6">
        <CallControl
          icon={isMuted ? MicOff : Mic}
          label={isMuted ? 'Unmute' : 'Mute'}
          isOn={isMuted}
          onPress={() => setIsMuted(!isMuted)}
        />
        <CallControl
          icon={isCameraOff ? VideoOff : Video}
          label="Camera"
          isOn={!isCameraOff}
          onPress={() => setIsCameraOff(!isCameraOff)}
        />
        <CallControl icon={PhoneOff} label="End call" variant="secondary" onPress={end} />
      </View>

      <BlockReportDialogs
        person={person}
        step={safetyStep}
        onStepChange={setSafetyStep}
        onBlockDone={leaveAfterBlock}
        isInCall
      />
    </View>
  );
};

export default VideoCall;
