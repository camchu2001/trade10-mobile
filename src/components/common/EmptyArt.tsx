import { Circle, G, Path, Rect, Text as SvgText } from 'react-native-svg';

import {
  Drawing,
  type DrawingLayer,
  ink,
  line,
  paper,
  solid,
  sparkle,
} from '@/components/common/Drawing';
import type { Topic } from '@/data/types';
import { getTopicTextColor } from '@/lib/topicColors';

type EmptyArtKind = 'sessions' | 'requests' | 'search' | 'credits';

const card = { x: 36, y: 30, width: 48, height: 62, rx: 8 };
const frontCard = { ...card, y: 26 };
const calendar = { x: 44, y: 40, width: 32, height: 30, rx: 4 };
const bubble =
  'M22 22 H90 Q100 22 100 32 V68 Q100 78 90 78 H50 L34 92 L37 78 H22 Q12 78 12 68 V32 Q12 22 22 22 Z';

// Three skill cards fanned out, a calendar on the front one.
const sessionLayers: DrawingLayer[] = [
  {
    color: 'text-card-1',
    shapes: (
      <G transform="rotate(-18 60 104)">
        <Rect {...card} {...solid} />
      </G>
    ),
  },
  {
    color: 'text-card-3',
    shapes: (
      <G transform="rotate(18 60 104)">
        <Rect {...card} {...solid} />
      </G>
    ),
  },
  {
    color: ink,
    shapes: (
      <>
        <G transform="rotate(-18 60 104)">
          <Rect {...card} {...line} />
        </G>
        <G transform="rotate(18 60 104)">
          <Rect {...card} {...line} />
        </G>
      </>
    ),
  },
  { color: 'text-card-2', shapes: <Rect {...frontCard} {...solid} /> },
  { color: paper, shapes: <Rect {...calendar} {...solid} /> },
  {
    color: ink,
    shapes: (
      <>
        <Rect {...frontCard} {...line} />
        <Rect {...calendar} {...line} />
        <Path d="M44 50 H76 M52 35 V44 M68 35 V44" {...line} />
        <Path d={sparkle(102, 20, 9)} {...solid} />
      </>
    ),
  },
];

// A speech bubble asking "?", in the picked skill's color (white when none is picked).
const getRequestLayers = (topic?: Topic): DrawingLayer[] => [
  { color: topic ? getTopicTextColor(topic) : paper, shapes: <Path d={bubble} {...solid} /> },
  {
    color: ink,
    shapes: (
      <>
        <Path d={bubble} {...line} />
        <SvgText
          x={56}
          y={62}
          fontFamily="Inter_700Bold"
          fontSize={32}
          textAnchor="middle"
          {...solid}>
          ?
        </SvgText>
        <Path d={sparkle(106, 96, 9)} {...solid} />
        <Path d={sparkle(16, 104, 6)} {...solid} />
      </>
    ),
  },
];

// A magnifier with an ×, over three skill-color dots.
const searchLayers: DrawingLayer[] = [
  { color: 'text-card-1', shapes: <Circle cx={14} cy={22} r={7} {...solid} /> },
  { color: 'text-card-2', shapes: <Circle cx={102} cy={22} r={6} {...solid} /> },
  { color: 'text-card-3', shapes: <Circle cx={20} cy={100} r={7} {...solid} /> },
  { color: paper, shapes: <Circle cx={54} cy={54} r={28} {...solid} /> },
  {
    color: ink,
    shapes: (
      <>
        <Circle cx={54} cy={54} r={28} {...line} />
        <Path d="M74 74 L96 96" {...line} strokeWidth={8} />
        <Path d="M44 44 L64 64 M64 44 L44 64" {...line} />
        <Path d={sparkle(106, 62, 8)} {...solid} />
      </>
    ),
  },
];

// A yellow clock coin: yellow is your minutes.
const creditLayers: DrawingLayer[] = [
  { color: 'text-credits', shapes: <Circle cx={60} cy={62} r={38} {...solid} /> },
  {
    color: ink,
    shapes: (
      <>
        <Circle cx={60} cy={62} r={38} {...line} />
        <Circle cx={60} cy={62} r={28} {...line} />
        <Path d="M60 46 V62 L72 70" {...line} />
        <Path d={sparkle(102, 22, 9)} {...solid} />
        <Path d={sparkle(16, 30, 6)} {...solid} />
      </>
    ),
  },
];

const getLayers = (kind: EmptyArtKind, topic?: Topic): DrawingLayer[] => {
  if (kind === 'requests') return getRequestLayers(topic);
  if (kind === 'search') return searchLayers;
  if (kind === 'credits') return creditLayers;
  return sessionLayers;
};

type EmptyArtProps = { kind: EmptyArtKind; topic?: Topic };

// The small colored drawing on top of an empty list. `topic` colors the requests bubble.
export const EmptyArt = ({ kind, topic }: EmptyArtProps) => (
  <Drawing layers={getLayers(kind, topic)} className="size-24" />
);
