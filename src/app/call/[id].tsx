import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import type { LucideIcon } from 'lucide-react-native';
import Mic from 'lucide-react-native/icons/mic';
import PhoneOff from 'lucide-react-native/icons/phone-off';
import Video from 'lucide-react-native/icons/video';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Placeholder } from '@/components/skeleton/Placeholder';
import { Button, ButtonIcon } from '@/primitives/Button';
import { Text } from '@/primitives/Text';

type CallControlProps = { icon: LucideIcon; label: string; onPress?: () => void };

// A round call button with its label underneath. No onPress shows it as off for now.
const CallControl = ({ icon, label, onPress }: CallControlProps) => (
  <View className="items-center gap-1">
    <Button
      variant="muted"
      size="icon"
      accessibilityLabel={label}
      disabled={!onPress}
      onPress={onPress}
      className="size-14">
      <ButtonIcon as={icon} size="md" />
    </Button>
    <Text variant="label" className="text-primary-foreground">
      {label}
    </Text>
  </View>
);

const VideoCall = () => (
  <SafeAreaView className="flex-1 bg-call px-5">
    <StatusBar style="light" />
    <Placeholder
      label="Teacher video, your video, timer, ⋯ menu"
      className="mt-4 flex-1 bg-primary-foreground/10"
    />
    <View className="flex-row justify-center gap-10 py-6">
      <CallControl icon={Mic} label="Mute" />
      <CallControl icon={Video} label="Camera" />
      <CallControl
        icon={PhoneOff}
        label="End call"
        onPress={() => router.replace('/session-complete/1')}
      />
    </View>
  </SafeAreaView>
);

export default VideoCall;
