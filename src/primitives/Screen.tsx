import { BottomTabBarHeightContext } from 'expo-router/tabs';
import { remapProps } from 'nativewind';
import { useContext, type ReactNode } from 'react';
import { View } from 'react-native';
import { KeyboardAwareScrollView, KeyboardToolbar } from 'react-native-keyboard-controller';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import { keyboardGap } from '@/theme/tokens';

// How far above the keyboard the focused box stops: past the bar on top of it (‹ › and Done,
// 42 tall), which floats a little higher on newer iPhones, plus a gap.
const keyboardBarSpace = 42 + 3 * keyboardGap;

// Lets contentContainerClassName style the scroll content.
remapProps(KeyboardAwareScrollView, { contentContainerClassName: 'contentContainerStyle' });

type ScreenProps = {
  header?: ReactNode;
  footer?: ReactNode;
  children: ReactNode;
};

// A page: safe area at the top, an optional fixed header, scrolling content, then an optional
// footer pinned to the bottom (for pages opened on top of the tabs). While typing, the focused
// text box scrolls into view and the keyboard covers the footer. A bar on the keyboard moves
// between boxes (‹ ›) and closes it (Done); dragging the page closes it too.
export const Screen = ({ header, footer, children }: ScreenProps) => {
  const insets = useSafeAreaInsets();
  // Tab pages end at the tab bar, so the keyboard bar drops by its height to sit on the keyboard.
  const tabBarHeight = useContext(BottomTabBarHeightContext) ?? 0;

  return (
    <SafeAreaView edges={['top']} className="flex-1 bg-background">
      {header}
      <KeyboardAwareScrollView
        bottomOffset={keyboardBarSpace}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        contentContainerClassName="gap-3 px-5 pb-10 pt-2">
        {children}
      </KeyboardAwareScrollView>
      {footer ? (
        <View
          className="border-t border-border bg-background px-5 pt-3"
          style={{ paddingBottom: Math.max(insets.bottom, keyboardGap) }}>
          {footer}
        </View>
      ) : null}
      <KeyboardToolbar offset={{ opened: tabBarHeight }} />
    </SafeAreaView>
  );
};
