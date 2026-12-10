import { router } from 'expo-router';
import { type ReactNode, useEffect, useState } from 'react';
import { PanResponder, Pressable, StyleSheet, View } from 'react-native';
import Animated, {
  type SharedValue,
  clamp,
  useAnimatedReaction,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';

import { FeaturedCard, openBook } from '@/components/home/FeaturedCard';
import type { Session } from '@/data/types';
import { useTextScale } from '@/hooks/useTextScale';
import { cn } from '@/lib/cn';
import { Text } from '@/primitives/Text';
import { motionDuration } from '@/theme/tokens';

// The deck's height at normal text size. It grows with bigger text, so each card's words and
// Book still fit.
const deckHeight = 192;

// Each card is pinned to the deck's left edge. A plain style: on phones, Reanimated's view drops
// position classes.
const styles = StyleSheet.create({ card: { position: 'absolute', top: 0, bottom: 0, left: 0 } });

// How far each card behind the front one sticks out on the right, and how much smaller it is.
const peek = 14;
const shrink = 0.06;
// A swipe past a quarter of the deck, or a quick flick (in points per millisecond), moves to the
// next card. A drag counts as a swipe once it has gone this far sideways.
const swipeShare = 0.25;
const flickSpeed = 0.5;
const swipeStart = 10;

// Keeps a number in 0 … count, so the deck loops: after the last card comes the first.
const wrap = (value: number, count: number): number => {
  'worklet';
  return ((value % count) + count) % count;
};

type DeckCardProps = {
  index: number;
  count: number;
  position: SharedValue<number>;
  cardWidth: number;
  isFront: boolean;
  children: ReactNode;
};

// One card's place in the deck. `position` is the front card's index; 0.5 = halfway to the next.
const DeckCard = ({ index, count, position, cardWidth, isFront, children }: DeckCardProps) => {
  const style = useAnimatedStyle(() => {
    const place = wrap(index - position.get(), count);
    // Between the last place and count = the card sliding off to the left, over the others.
    if (place > count - 1) {
      const flown = count - place;
      return {
        zIndex: count + 1,
        opacity: 1,
        transform: [{ translateX: -flown * cardWidth * 1.1 }, { scale: 1 }],
      };
    }
    const depth = Math.min(place, 2);
    const scale = 1 - depth * shrink;
    return {
      zIndex: count - Math.floor(place),
      opacity: clamp(3 - place, 0, 1),
      transform: [{ translateX: depth * peek + (cardWidth * (1 - scale)) / 2 }, { scale }],
    };
  });

  return (
    <Animated.View
      pointerEvents={isFront ? 'auto' : 'none'}
      accessibilityElementsHidden={!isFront}
      importantForAccessibility={isFront ? 'auto' : 'no-hide-descendants'}
      style={[styles.card, { width: cardWidth }, style]}>
      {children}
    </Animated.View>
  );
};

type FeaturedDeckProps = { sessions: Session[] };

// Home's featured sessions as a stack of colored cards. Swipe the front card left or right to
// flip through; it loops. A tap opens the session; Book opens booking.
export const FeaturedDeck = ({ sessions }: FeaturedDeckProps) => {
  const count = sessions.length;
  const [width, setWidth] = useState(0);
  const [current, setCurrent] = useState(0);
  const position = useSharedValue(0);
  const start = useSharedValue(0);
  const deckWidth = useSharedValue(1);
  const cardCount = useSharedValue(count);
  const cardWidth = width - peek * Math.min(count - 1, 2);
  const height = deckHeight * Math.max(useTextScale(), 1);

  useEffect(() => {
    cardCount.set(count);
  }, [cardCount, count]);

  useAnimatedReaction(
    () => Math.round(position.get()),
    (now, before) => {
      if (now !== before) scheduleOnRN(setCurrent, wrap(now, count));
    },
  );

  const move = (step: number): void => {
    position.set(
      withTiming(Math.round(position.get()) + step, {
        duration: motionDuration.medium,
      }),
    );
  };
  // Taps only count when the deck is still, not at the end of a swipe.
  const isStill = (): boolean => Math.abs(position.get() - Math.round(position.get())) < 0.01;

  // Made once, so a swipe keeps its place when the deck redraws; sizes come from shared values.
  const [swipe] = useState(() => {
    const settle = (dx: number, vx: number): void => {
      const isFar = Math.abs(dx) > deckWidth.get() * swipeShare || Math.abs(vx) > flickSpeed;
      const step = isFar ? (dx < 0 ? 1 : -1) : 0;
      position.set(withTiming(start.get() + step, { duration: motionDuration.medium }));
    };
    return PanResponder.create({
      // Only sideways drags, and only with 2+ cards; up-and-down drags stay with the page.
      onMoveShouldSetPanResponderCapture: (_, { dx, dy }) =>
        cardCount.get() > 1 && Math.abs(dx) > swipeStart && Math.abs(dx) > Math.abs(dy),
      onPanResponderTerminationRequest: () => false,
      onPanResponderGrant: () => start.set(Math.round(position.get())),
      onPanResponderMove: (_, { dx }) => {
        const from = start.get();
        position.set(clamp(from - dx / deckWidth.get(), from - 1, from + 1));
      },
      onPanResponderRelease: (_, { dx, vx }) => settle(dx, vx),
      onPanResponderTerminate: (_, { dx, vx }) => settle(dx, vx),
    });
  });

  return (
    <View className="gap-3">
      <View
        style={{ height }}
        onLayout={(event) => {
          setWidth(event.nativeEvent.layout.width);
          deckWidth.set(event.nativeEvent.layout.width);
        }}
        {...swipe.panHandlers}>
        {width > 0
          ? sessions.map((session, index) => (
              <DeckCard
                key={session.id}
                index={index}
                count={count}
                position={position}
                cardWidth={cardWidth}
                isFront={index === wrap(current, count)}>
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={`${session.title}, ${session.topic}`}
                  accessibilityActions={[
                    { name: 'book', label: 'Book' },
                    ...(count > 1
                      ? [
                          { name: 'next', label: 'Next featured session' },
                          { name: 'previous', label: 'Previous featured session' },
                        ]
                      : []),
                  ]}
                  onAccessibilityAction={(event) => {
                    const action = event.nativeEvent.actionName;
                    if (action === 'book') openBook(session.id);
                    if (action === 'next') move(1);
                    if (action === 'previous') move(-1);
                  }}
                  onPress={() => {
                    if (isStill()) {
                      router.push({ pathname: '/session/[id]', params: { id: session.id } });
                    }
                  }}
                  className="h-full">
                  <FeaturedCard session={session} />
                </Pressable>
              </DeckCard>
            ))
          : null}
      </View>
      {count > 1 ? (
        <View
          accessibilityElementsHidden
          importantForAccessibility="no-hide-descendants"
          className="flex-row items-center gap-1.5">
          {sessions.map((session, index) => (
            <View
              key={session.id}
              className={cn(
                'h-1.5 rounded-full',
                index === wrap(current, count) ? 'w-4 bg-primary' : 'w-1.5 bg-subtle',
              )}
            />
          ))}
          <Text variant="label" className="ml-2 text-muted-foreground">
            Swipe for more
          </Text>
        </View>
      ) : null}
    </View>
  );
};
