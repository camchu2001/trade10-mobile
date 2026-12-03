import { remapProps } from 'nativewind';
import { type ReactNode, useState } from 'react';
import { View } from 'react-native';
import { KeyboardAwareScrollView, KeyboardStickyView } from 'react-native-keyboard-controller';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import { keyboardGap } from '@/theme/tokens';

// Lets contentContainerClassName style the scroll content.
remapProps(KeyboardAwareScrollView, { contentContainerClassName: 'contentContainerStyle' });

type ScreenProps = { header?: ReactNode; footer?: ReactNode; children: ReactNode };

// A page: safe area at the top, an optional fixed header, scrolling content, then an optional
// footer pinned to the bottom (for pages opened on top of the tabs). The keyboard scrolls the
// focused text box into view and lifts the footer; tapping or dragging the page closes it.
export const Screen = ({ header, footer, children }: ScreenProps) => {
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
        contentContainerClassName="gap-3 px-5 pb-10 pt-2">
        {children}
      </KeyboardAwareScrollView>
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
