import Constants from 'expo-constants';
import { router } from 'expo-router';
import Pencil from 'lucide-react-native/icons/pencil';
import Plus from 'lucide-react-native/icons/plus';
import { View } from 'react-native';

import { CreditLink } from '@/components/skeleton/CreditLink';
import { Placeholder } from '@/components/skeleton/Placeholder';
import { Button, ButtonIcon, ButtonText } from '@/primitives/Button';
import { PageTitle } from '@/primitives/PageTitle';
import { Screen } from '@/primitives/Screen';
import { Text } from '@/primitives/Text';

const Profile = () => (
  <Screen>
    <PageTitle title="Profile">
      <Button
        variant="muted"
        size="icon"
        accessibilityLabel="Edit profile"
        onPress={() => router.push('/edit-profile')}>
        <ButtonIcon as={Pencil} />
      </Button>
    </PageTitle>
    <Placeholder label="Photo, Alex Kim, Grad student · Northeastern" className="h-40" />
    <View className="items-center">
      <CreditLink />
    </View>
    <Placeholder label="About / Availability switch" className="h-10" />
    <Placeholder
      label="Bio, skills, experience, interests. The Availability side holds your calendar."
      className="h-40"
    />
    <Text variant="subhead" className="mt-3">
      Your sessions
    </Text>
    <Button variant="secondary" size="lg" onPress={() => router.push('/session/new')}>
      <ButtonIcon as={Plus} />
      <ButtonText>Create session</ButtonText>
    </Button>
    <Text
      variant="label"
      className="mt-2 py-4 text-center text-subtle"
      onLongPress={() => router.push('/design-system')}>
      Version {Constants.expoConfig?.version}
    </Text>
  </Screen>
);

export default Profile;
