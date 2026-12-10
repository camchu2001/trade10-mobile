import { useWindowDimensions } from 'react-native';

import { maxTextScale } from '@/theme/tokens';

// How much the phone's text size setting grows the app's text: 1 is normal, and it stops at
// maxTextScale, like <Text>. For fixed sizes that hold text and must grow with it.
export const useTextScale = (): number => Math.min(useWindowDimensions().fontScale, maxTextScale);
