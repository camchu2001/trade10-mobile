import { View } from 'react-native';

import { ChoiceChips } from '@/components/common/ChoiceChips';
import { lengths } from '@/data/sessions';
import type { Length, LevelFilter } from '@/data/types';
import {
  formatRequestCount,
  defaultFeedFilters,
  type FeedFilters,
  type FeedSort,
  sortLabels,
} from '@/lib/requestFeed';
import { Button, ButtonText } from '@/primitives/Button';
import { FieldLabel } from '@/primitives/Input';
import { RadioGroup } from '@/primitives/RadioGroup';
import { Sheet } from '@/primitives/Sheet';

const sortOptions = (Object.keys(sortLabels) as FeedSort[]).map((value) => ({
  value,
  label: sortLabels[value],
}));
const levelOptions: (LevelFilter | 'Any')[] = ['Any', 'Beginner', 'Intermediate', 'Advanced'];
const lengthOptions: (Length | 'Any')[] = ['Any', ...lengths];

type FeedFilterSheetProps = {
  visible: boolean;
  filters: FeedFilters;
  onChange: (filters: FeedFilters) => void;
  // How many requests the current choices show, for the button.
  resultCount: number;
  onClose: () => void;
};

// Community's sort and filters. Choices apply right away; the button just closes the sheet.
export const FeedFilterSheet = ({
  visible,
  filters,
  onChange,
  resultCount,
  onClose,
}: FeedFilterSheetProps) => (
  <Sheet
    visible={visible}
    title="Sort and filter"
    onClose={onClose}
    action={
      <Button variant="ghost" size="sm" onPress={() => onChange(defaultFeedFilters)}>
        <ButtonText>Reset</ButtonText>
      </Button>
    }>
    <View>
      <FieldLabel>Sort by</FieldLabel>
      <RadioGroup
        options={sortOptions}
        value={filters.sort}
        onChange={(sort) => onChange({ ...filters, sort })}
      />
    </View>
    <ChoiceChips
      label="Level"
      options={levelOptions}
      isPicked={(option) => option === (filters.level ?? 'Any')}
      onPress={(option) => onChange({ ...filters, level: option === 'Any' ? null : option })}
    />
    <ChoiceChips
      label="Session length"
      options={lengthOptions}
      isPicked={(option) => option === (filters.length ?? 'Any')}
      onPress={(option) => onChange({ ...filters, length: option === 'Any' ? null : option })}
      formatOption={(option) => (option === 'Any' ? 'Any' : `${option} min`)}
    />
    <Button size="lg" className="mt-2" onPress={onClose}>
      <ButtonText>{`Show ${formatRequestCount(resultCount)}`}</ButtonText>
    </Button>
  </Sheet>
);
