import { router } from 'expo-router';
import Clock from 'lucide-react-native/icons/clock';

import { Chip } from '@/primitives/Chip';

type CreditPillProps = { minutes: number };

// The yellow "120 min" pill on Home and Profile. A tap opens Credits.
export const CreditPill = ({ minutes }: CreditPillProps) => (
  <Chip
    size="sm"
    variant="credits"
    icon={Clock}
    label={`${minutes} min`}
    accessibilityLabel={`${minutes} min credit`}
    onPress={() => router.push('/credits')}
  />
);
