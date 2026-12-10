import { cssInterop } from 'nativewind';
import type { ReactNode } from 'react';
import { type StyleProp, View, type ViewStyle } from 'react-native';
import Svg from 'react-native-svg';

import { cn } from '@/lib/cn';

type LayerProps = {
  children: ReactNode;
  color?: string;
  style?: StyleProp<ViewStyle>;
  className?: string;
};

// One coat of paint: every shape in it uses currentColor, set by a text color class.
const Layer = ({ children, ...props }: LayerProps) => (
  <Svg viewBox="0 0 120 120" width="100%" height="100%" {...props}>
    {children}
  </Svg>
);

cssInterop(Layer, { className: { target: 'style', nativeStyleToProp: { color: true } } });

// Shape styles for drawings: an ink outline, a thinner one, and a solid fill.
export const line = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 3,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
} as const;
export const thinLine = { ...line, strokeWidth: 1.75 } as const;
export const solid = { fill: 'currentColor' } as const;

export const paper = 'text-surface';
export const ink = 'text-foreground';

// A four-point sparkle centered on (x, y).
export const sparkle = (x: number, y: number, size: number): string =>
  `M${x} ${y - size} Q${x + 1} ${y - 1} ${x + size} ${y} Q${x + 1} ${y + 1} ${x} ${y + size} ` +
  `Q${x - 1} ${y + 1} ${x - size} ${y} Q${x - 1} ${y - 1} ${x} ${y - size} Z`;

// A coat of paint: its text color class (e.g. text-card-2) and the shapes painted in it.
export type DrawingLayer = { color: string; shapes: ReactNode };

type DrawingProps = { layers: DrawingLayer[]; className?: string };

// A 120×120 drawing painted layer by layer, bottom first. Screen readers skip it.
export const Drawing = ({ layers, className }: DrawingProps) => (
  <View
    accessibilityElementsHidden
    importantForAccessibility="no-hide-descendants"
    className={cn('size-28', className)}>
    {layers.map((layer, index) => (
      <Layer key={index} className={cn('absolute inset-0', layer.color)}>
        {layer.shapes}
      </Layer>
    ))}
  </View>
);
