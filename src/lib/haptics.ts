import * as Haptics from 'expo-haptics';

// Haptics are extra: a phone or browser without them just skips the buzz.
const ignoreError = (): void => undefined;

// A light tick when a pick changes: a tab, chip, option, star, day or switch.
export const playSelectionHaptic = (): void => {
  Haptics.selectionAsync().catch(ignoreError);
};

// A success buzz when something is done: booked, published, session complete.
export const playSuccessHaptic = (): void => {
  Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(ignoreError);
};
