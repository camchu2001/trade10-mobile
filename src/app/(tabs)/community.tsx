import { router } from 'expo-router';
import Plus from 'lucide-react-native/icons/plus';

import { Placeholder } from '@/components/skeleton/Placeholder';
import { Button, ButtonIcon, ButtonText } from '@/primitives/Button';
import { PageTitle } from '@/primitives/PageTitle';
import { Screen } from '@/primitives/Screen';

const Community = () => (
  <Screen>
    <PageTitle title="Community">
      <Button size="sm" onPress={() => router.push('/request/new')}>
        <ButtonIcon as={Plus} />
        <ButtonText>New request</ButtonText>
      </Button>
    </PageTitle>
    <Placeholder label="Topic filters" className="h-16" />
    <Placeholder
      label="Request card from Priya. “Offer to help” opens a pop-up in 2c."
      className="h-48"
    />
    <Placeholder label="Request card from Marco" className="h-48" />
  </Screen>
);

export default Community;
