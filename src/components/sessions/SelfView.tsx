import { CameraView } from 'expo-camera';
import { cssInterop } from 'nativewind';
import type { ReactNode } from 'react';
import { View } from 'react-native';

import { cn } from '@/lib/cn';

cssInterop(CameraView, { className: 'style' });

type SelfViewProps = { isOn: boolean; className?: string; children?: ReactNode };

// Your front camera, mirrored, behind any children (e.g. a "You" label).
// Only shown on this phone: nothing is recorded or sent.
export const SelfView = ({ isOn, className, children }: SelfViewProps) => (
  <View className={cn('overflow-hidden', className)}>
    {isOn ? <CameraView facing="front" mirror className="absolute inset-0" /> : null}
    {children}
  </View>
);
