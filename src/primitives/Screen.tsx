import type { ReactNode } from 'react';
import { ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type ScreenProps = { header?: ReactNode; children: ReactNode };

// A page: safe area at the top, an optional fixed header, then scrolling content.
export const Screen = ({ header, children }: ScreenProps) => (
  <SafeAreaView edges={['top']} className="flex-1 bg-background">
    {header}
    <ScrollView contentContainerClassName="gap-3 px-5 pb-10 pt-2">{children}</ScrollView>
  </SafeAreaView>
);
