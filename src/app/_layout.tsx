import '../global.css';

import { Inter_400Regular } from '@expo-google-fonts/inter/400Regular';
import { Inter_500Medium } from '@expo-google-fonts/inter/500Medium';
import { Inter_600SemiBold } from '@expo-google-fonts/inter/600SemiBold';
import { Inter_700Bold } from '@expo-google-fonts/inter/700Bold';
import { useFonts } from 'expo-font';
import { type ErrorBoundaryProps, Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { KeyboardProvider } from 'react-native-keyboard-controller';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ErrorState } from '@/primitives/ErrorState';
import { Toast } from '@/primitives/Toast';

SplashScreen.preventAutoHideAsync();

// "Done" pages fade in over the form they replace, and can't be swiped back to it.
const doneOptions = { animation: 'fade', gestureEnabled: false } as const;

// The crash screen: shown instead of the app when a page breaks while drawing.
// "Try again" draws it again; your bookings and changes stay.
export const ErrorBoundary = ({ retry }: ErrorBoundaryProps) => {
  // A crash before the fonts load would otherwise leave the splash screen up.
  useEffect(() => {
    SplashScreen.hideAsync();
  }, []);

  return (
    <SafeAreaView className="flex-1 justify-center bg-background">
      <ErrorState
        message="This page hit a problem. Try again, or close and reopen the app."
        onRetry={() => void retry()}
      />
    </SafeAreaView>
  );
};

// Keeps the splash screen up until Inter loads. If it fails, the app opens with the system font.
const RootLayout = () => {
  const [fontsLoaded, fontError] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
  });
  const isReady = fontsLoaded || fontError !== null;

  useEffect(() => {
    if (isReady) SplashScreen.hideAsync();
  }, [isReady]);

  if (!isReady) return null;

  return (
    <KeyboardProvider>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="booking-confirmed" options={doneOptions} />
        <Stack.Screen name="request/published" options={doneOptions} />
        <Stack.Screen name="session-complete/[id]" options={doneOptions} />
        {/* Not a modal: swapping a modal for Session complete flashed My Sessions in between. */}
        <Stack.Screen
          name="call/[id]"
          options={{ animation: 'slide_from_bottom', gestureEnabled: false }}
        />
        <Stack.Screen name="edit-profile" options={{ presentation: 'modal' }} />
        <Stack.Screen name="booking/notes/[id]" options={{ presentation: 'modal' }} />
      </Stack>
      <Toast />
    </KeyboardProvider>
  );
};

export default RootLayout;
