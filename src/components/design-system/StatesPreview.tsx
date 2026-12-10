import { useEffect, useState } from 'react';
import { View } from 'react-native';

import { EmptyArt } from '@/components/common/EmptyArt';
import { Button, ButtonText } from '@/primitives/Button';
import { EmptyState } from '@/primitives/EmptyState';
import { ErrorState } from '@/primitives/ErrorState';
import { ListRow } from '@/primitives/ListRow';
import { SegmentedControl } from '@/primitives/SegmentedControl';
import { Skeleton, SkeletonList } from '@/primitives/Skeleton';

type ListState = 'loading' | 'empty' | 'error' | 'loaded';

const listStates: { value: ListState; label: string }[] = [
  { value: 'loading', label: 'Loading' },
  { value: 'empty', label: 'Empty' },
  { value: 'error', label: 'Error' },
  { value: 'loaded', label: 'Loaded' },
];

// A list that can show each state. Every button moves it to another state.
export const StatesPreview = () => {
  const [state, setState] = useState<ListState>('loading');
  const [isRetrying, setIsRetrying] = useState(false);

  // "Try again" shows the loading rows for a second, then the list.
  useEffect(() => {
    if (!isRetrying) return;
    const timer = setTimeout(() => {
      setIsRetrying(false);
      setState('loaded');
    }, 1000);
    return () => clearTimeout(timer);
  }, [isRetrying]);

  const pickState = (value: ListState): void => {
    setIsRetrying(false);
    setState(value);
  };
  const retry = (): void => {
    setState('loading');
    setIsRetrying(true);
  };

  return (
    <View className="gap-3">
      <SegmentedControl options={listStates} value={state} onChange={pickState} />
      {state === 'loading' ? (
        <>
          <SkeletonList rows={2} />
          <Skeleton className="h-24 rounded-md" />
        </>
      ) : null}
      {state === 'empty' ? (
        <EmptyState
          art={<EmptyArt kind="sessions" />}
          title="No upcoming sessions"
          message="Sessions you book show up here.">
          <Button onPress={() => pickState('loaded')}>
            <ButtonText>Find a session</ButtonText>
          </Button>
        </EmptyState>
      ) : null}
      {state === 'error' ? <ErrorState onRetry={retry} /> : null}
      {state === 'loaded' ? (
        <>
          <ListRow
            title="Beginner guitar chords"
            subtitle="Tap to empty the list"
            onPress={() => pickState('empty')}
          />
          <ListRow
            title="Spanish conversation"
            subtitle="Tap to show the error"
            onPress={() => pickState('error')}
          />
        </>
      ) : null}
    </View>
  );
};
