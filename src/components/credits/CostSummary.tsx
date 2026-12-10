import Clock from 'lucide-react-native/icons/clock';
import type { ComponentProps } from 'react';
import { View } from 'react-native';

import { Card } from '@/primitives/Card';
import { Chip } from '@/primitives/Chip';
import { Text } from '@/primitives/Text';

type CostRowProps = {
  label: string;
  amount: string;
  variant: ComponentProps<typeof Chip>['variant'];
};

// One line of the receipt. `accessible` reads the label and the amount together.
const CostRow = ({ label, amount, variant }: CostRowProps) => (
  <View accessible className="flex-row items-center justify-between">
    <Text variant="body-small" className="text-muted-foreground">
      {label}
    </Text>
    <Chip size="sm" variant={variant} icon={Clock} label={amount} />
  </View>
);

type CostSummaryProps = { cost: number; balance: number };

// Book's mini receipt: what the session costs, your credit and what's left after the call.
export const CostSummary = ({ cost, balance }: CostSummaryProps) => (
  <Card className="py-3">
    <CostRow label="This session" amount={`−${cost} min`} variant="spent" />
    <CostRow label="Your credit" amount={`${balance} min`} variant="credits" />
    <View className="h-px bg-border" />
    <CostRow label="Left after the call" amount={`${balance - cost} min`} variant="earned" />
  </Card>
);
