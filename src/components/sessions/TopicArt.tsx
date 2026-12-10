import { cssInterop } from 'nativewind';
import type { ReactNode } from 'react';
import { type StyleProp, View, type ViewStyle } from 'react-native';
import Svg, { Circle, Ellipse, G, Path, Text as SvgText } from 'react-native-svg';

import type { Topic } from '@/data/types';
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

const line = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 3,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
} as const;
const thinLine = { ...line, strokeWidth: 1.75 } as const;
const solid = { fill: 'currentColor' } as const;
const labelFont = { fontFamily: 'Inter_700Bold', fontSize: 15, textAnchor: 'middle' } as const;

const sparkle = (x: number, y: number, size: number): string =>
  `M${x} ${y - size} Q${x + 1} ${y - 1} ${x + size} ${y} Q${x + 1} ${y + 1} ${x} ${y + size} ` +
  `Q${x - 1} ${y + 1} ${x - size} ${y} Q${x - 1} ${y - 1} ${x} ${y - size} Z`;

// Guitar parts, drawn upright and then tilted.
const guitarBody =
  'M60 44 C70 44 76 50 75 58 C74 64 70 66 71 70 C72 74 82 76 82 88 C82 101 72 108 60 108 ' +
  'C48 108 38 101 38 88 C38 76 48 74 49 70 C50 66 46 64 45 58 C44 50 50 44 60 44 Z';
const guitarNeck = 'M56 46 V12 H64 V46';
const guitarHead = 'M54 2 H66 Q68 2 68 4 V12 H52 V4 Q52 2 54 2 Z';
const helloBubble =
  'M18 14 H82 Q90 14 90 22 V46 Q90 54 82 54 H34 L22 64 L24 54 H18 Q10 54 10 46 V22 Q10 14 18 14 Z';
const hiBubble =
  'M44 66 H104 Q112 66 112 74 V92 Q112 100 104 100 H100 L102 110 L90 100 H44 ' +
  'Q36 100 36 92 V74 Q36 66 44 66 Z';
const laptopScreen = 'M28 22 H92 Q98 22 98 28 V78 H22 V28 Q22 22 28 22 Z';
const laptopBase = 'M10 80 H110 V84 Q110 90 104 90 H16 Q10 90 10 84 Z';
const cupcakeCup = 'M34 70 H86 L79 108 H41 Z';
const frosting =
  'M30 70 C22 70 22 58 31 56 C28 44 42 38 50 45 C53 33 70 33 72 44 C80 38 94 46 89 57 ' +
  'C98 59 98 70 90 70 Z';

type ArtLayer = { tone: 'paper' | 'ink'; shapes: ReactNode };

// One white-and-ink drawing per skill. Layers are painted in order: paper (white) under ink.
const art: Record<Topic, ArtLayer[]> = {
  Music: [
    {
      tone: 'paper',
      shapes: (
        <>
          <G transform="rotate(35 60 60)">
            <Path d={guitarBody} {...solid} />
            <Path d={`${guitarNeck} Z`} {...solid} />
            <Path d={guitarHead} {...solid} />
          </G>
          <Path d={sparkle(104, 50, 10)} {...solid} />
        </>
      ),
    },
    {
      tone: 'ink',
      shapes: (
        <>
          <G transform="rotate(35 60 60)">
            <Path d={guitarBody} {...line} />
            <Path d={guitarNeck} {...line} />
            <Path d="M56 20 H64 M56 27 H64 M56 34 H64" {...thinLine} />
            <Path d={guitarHead} {...line} />
            <Circle cx={49} cy={5} r={2} {...solid} />
            <Circle cx={49} cy={10} r={2} {...solid} />
            <Circle cx={71} cy={5} r={2} {...solid} />
            <Circle cx={71} cy={10} r={2} {...solid} />
            <Circle cx={60} cy={78} r={7} {...solid} />
            <Path d="M58.5 12 V96 M61.5 12 V96" {...thinLine} />
            <Path d="M51 94 H69 V99 H51 Z" {...solid} />
          </G>
          <Path d="M30 44 V16 C36 18 40 22 38 30" {...line} />
          <Ellipse cx={25} cy={45} rx={6} ry={4.5} transform="rotate(-20 25 45)" {...solid} />
          <Path d={sparkle(104, 50, 10)} {...line} strokeWidth={2.5} />
        </>
      ),
    },
  ],
  Languages: [
    {
      tone: 'paper',
      shapes: (
        <>
          <Path d={helloBubble} {...solid} />
          <Path d={sparkle(18, 86, 8)} {...solid} />
        </>
      ),
    },
    {
      tone: 'ink',
      shapes: (
        <>
          <Path d={helloBubble} {...line} />
          <SvgText x={50} y={40} {...labelFont} {...solid}>
            ¡Hola!
          </SvgText>
          <Path d={hiBubble} {...solid} />
          <Path d={sparkle(18, 86, 8)} {...line} strokeWidth={2.5} />
        </>
      ),
    },
    {
      tone: 'paper',
      shapes: (
        <SvgText x={74} y={88} {...labelFont} {...solid}>
          Hi!
        </SvgText>
      ),
    },
  ],
  Coding: [
    {
      tone: 'paper',
      shapes: (
        <>
          <Path d={laptopScreen} {...solid} />
          <Path d={laptopBase} {...solid} />
          <Path d={sparkle(108, 14, 8)} {...solid} />
        </>
      ),
    },
    {
      tone: 'ink',
      shapes: (
        <>
          <Path d={laptopScreen} {...line} />
          <Path d={laptopBase} {...line} />
          <Path d="M50 40 L40 50 L50 60 M66 38 L56 62 M72 40 L82 50 L72 60" {...line} />
          <Path d={sparkle(108, 14, 8)} {...line} strokeWidth={2.5} />
        </>
      ),
    },
  ],
  Baking: [
    {
      tone: 'paper',
      shapes: (
        <>
          <Path d={cupcakeCup} {...solid} />
          <Path d={frosting} {...solid} />
          <Path d={sparkle(18, 30, 9)} {...solid} />
        </>
      ),
    },
    {
      tone: 'ink',
      shapes: (
        <>
          <Path d={cupcakeCup} {...line} />
          <Path d="M48 70 L51 108 M60 70 V108 M72 70 L69 108" {...thinLine} />
          <Path d={frosting} {...line} />
          <Path d="M42 58 L46 55 M58 50 L62 52 M74 56 L78 53 M52 62 L55 65" {...line} />
          <Path d="M62 23 C62 16 66 12 72 10" {...line} />
          <Circle cx={62} cy={30} r={7} {...solid} />
          <Path d={sparkle(18, 30, 9)} {...line} strokeWidth={2.5} />
        </>
      ),
    },
  ],
};

type TopicArtProps = { topic: Topic; className?: string };

// The skill's drawing on featured cards, session banners and request cards. Only white and ink,
// so it never adds a color.
export const TopicArt = ({ topic, className }: TopicArtProps) => (
  <View
    accessibilityElementsHidden
    importantForAccessibility="no-hide-descendants"
    className={cn('size-28', className)}>
    {art[topic].map((layer, index) => (
      <Layer
        key={index}
        className={cn(
          'absolute inset-0',
          layer.tone === 'ink' ? 'text-foreground' : 'text-surface',
        )}>
        {layer.shapes}
      </Layer>
    ))}
  </View>
);
