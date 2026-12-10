import { remapProps } from 'nativewind';
import { type ReactNode, useState } from 'react';
import { View } from 'react-native';
import { KeyboardAwareScrollView, KeyboardStickyView } from 'react-native-keyboard-controller';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import { cn } from '@/lib/cn';
import { keyboardGap } from '@/theme/tokens';

// Lets contentContainerClassName style the scroll content.
remapProps(KeyboardAwareScrollView, { contentContainerClassName: 'contentContainerStyle' });

type ScreenProps = {
  header?: ReactNode;
  footer?: ReactNode;
  // A button floating over the bottom-right corner; the page gets room below so it covers nothing.
  floating?: ReactNode;
  // How far the page is scrolled, e.g. to shrink the floating button.
  onScroll?: (offsetY: number) => void;
  children: ReactNode;
};

// A page: safe area at the top, an optional fixed header, scrolling content, then an optional
// footer pinned to the bottom (for pages opened on top of the tabs). The keyboard scrolls the
// focused text box into view and lifts the footer; tapping or dragging the page closes it.
export const Screen = ({ header, footer, floating, onScroll, children }: ScreenProps) => {
  const insets = useSafeAreaInsets();
  const [footerHeight, setFooterHeight] = useState(0);
  const footerPadding = Math.max(insets.bottom, keyboardGap);

  return (
    <SafeAreaView edges={['top']} className="flex-1 bg-background">
      {header}
      <KeyboardAwareScrollView
        bottomOffset={footer ? footerHeight - footerPadding + 2 * keyboardGap : keyboardGap}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        onScroll={onScroll ? (event) => onScroll(event.nativeEvent.contentOffset.y) : undefined}
        contentContainerClassName={cn('gap-3 px-5 pt-2', floating ? 'pb-20' : 'pb-10')}>
        {children}
      </KeyboardAwareScrollView>
      {floating ? <View className="absolute bottom-4 right-5">{floating}</View> : null}
      {footer ? (
        <KeyboardStickyView offset={{ opened: footerPadding - keyboardGap }}>
          <View
            onLayout={(event) => setFooterHeight(event.nativeEvent.layout.height)}
            className="border-t border-border bg-background px-5 pt-3"
            style={{ paddingBottom: footerPadding }}>
            {footer}
          </View>
        </KeyboardStickyView>
      ) : null}
    </SafeAreaView>
  );
};
