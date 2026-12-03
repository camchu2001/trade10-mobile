# Trade 10 Mobile

Trade10 is a project for CS 5340 - Human Computer Interaction. It's built with Expo SDK 58, React Native, TypeScript and Expo Router. The app has no backend: all data is mocked on the device.

## Run it on your phone

1. Install **Expo Go** from the App Store or Play Store. On iPhone, sign in to the same Expo account as the CLI (`eas whoami`).
2. Run `pnpm install`, then `pnpm start`.
3. Scan the QR code. On iPhone use the Camera app; on Android use Expo Go.
   - If your phone isn't on the same Wi-Fi as your Mac, use `pnpm start --tunnel`.

## Scripts

| Script                                   | What it does                                                       |
| ---------------------------------------- | ------------------------------------------------------------------ |
| `pnpm start`                             | Starts the dev server (QR code for Expo Go)                        |
| `pnpm ios` / `pnpm android` / `pnpm web` | Starts it and opens the iOS Simulator, Android emulator or browser |
| `pnpm typecheck`                         | Checks TypeScript                                                  |
| `pnpm lint`                              | Runs ESLint (Expo config + Prettier)                               |
| `pnpm format`                            | Formats the code with Prettier                                     |
| `pnpm doctor`                            | Runs `expo-doctor` to check dependency versions                    |
| `pnpm share 'what changed'`              | Publishes the current code to testers in Expo Go (commit first)    |

## Publish to testers from GitHub

The same as `pnpm share`, without your Mac. It runs only when you click it, never on its own, so testers' app never changes mid-test.

1. On GitHub: **Actions** → **Publish to Expo Go** → **Run workflow**.
2. Pick the branch (usually `main`), type what changed, and click **Run workflow**.
3. Testers open the new version in Expo Go a few minutes later.

One-time setup: create an access token on expo.dev (**Account settings** → **Access tokens**), then save it as the `EXPO_TOKEN` repository secret: run `gh secret set EXPO_TOKEN` and paste it in.

## Layout

- `src/app/`: screens. Each file is a route (Expo Router). `(tabs)/` holds the 4 tabs; the other pages open on top of them.
- `src/primitives/`: shared base components (Text, Button, Icon, Avatar, Chip, Card, Input, TextArea, SearchBar, SegmentedControl, Dialog, Calendar, RadioGroup, StarRating, Switch, CreditPill, Header, PageTitle, ListRow, Screen, SuccessHeader, Skeleton, EmptyState, ErrorState). Use these, not raw React Native ones.
- Design system preview: a hidden page with every color, text size and base component, plus the loading, empty and error states and a keyboard check. Long-press the version line at the bottom of Profile. Its larger demos live in `src/components/design-system/`.
- `src/components/<area>/`: pieces for one area. `skeleton/` holds temporary stand-ins (grey `Placeholder` boxes, `SearchLink`, `CreditLink`) that later steps replace.
- `src/lib/cn.ts`: joins class names; when two set the same thing, the last wins.
- `src/lib/dates.ts`: date math for the seed data, counted from the phone's today.
- `src/lib/haptics.ts`: `playSelectionHaptic` (a light tick when a pick changes) and `playSuccessHaptic` (a buzz when something is done).
- `src/global.css`: color variables, named by job (`background`, `primary`, `muted`…). Grey for now; the real palette only changes this file.
- `tailwind.config.js`: turns the colors, text sizes (`text-display` … `text-label`), Inter font weights and corners (`rounded-sm|md|lg|full`) into classes.
- `src/theme/tokens.ts`: numbers for props that can't take a class (icon sizes, the 44×44 tap area, the largest text size, the gap above the keyboard, how long small moves take).
- `src/data/`: seed data (you, teachers, sessions, bookings, community requests), hardcoded. The app starts from it on every launch.
- `src/store/`: one Zustand store (`useDemoStore`) that starts from the seed; taps change it. Nothing is saved on the phone, so fully closing the app resets it. `selectors.ts` holds read helpers (credit balance, open times).
- `assets/`: icon, splash, images and fonts.

## Styling

- NativeWind: Tailwind classes on React Native views, e.g. `className="bg-background p-5"`.
- Only the design system's colors, text sizes and corners exist. Tailwind's own (`bg-gray-100`, `text-sm`, `rounded-xl`) do nothing. Spacing is Tailwind's 4px scale (`p-4` = 16px).
- Font: Inter, loaded behind the splash screen.
- Icons: Lucide, imported one at a time (`import House from 'lucide-react-native/icons/house'`) so only the icons we use ship. Color them with a text class: `<Icon as={House} className="text-muted-foreground" />`. Add `filled` to fill the shape in the same color (a filled star).
- Prettier sorts the classes (`pnpm format`).

Only use libraries that ship inside Expo Go. A custom native module would stop the app from opening in Expo Go.

## Page states and the keyboard

- Loading: `Skeleton` (one grey pulsing shape) or `SkeletonList` (rows shaped like `ListRow`). It doesn't pulse when Reduce Motion is on (the setting is read when the app opens).
- Nothing to show: `EmptyState` (icon, title, one line, optional buttons). Something failed: `ErrorState` with "Try again".
- Keyboard: `Screen` scrolls the focused text box above the keyboard, and tapping or dragging the page closes it. Pass `footer` to pin a button at the bottom that rides above the keyboard; it's for pages opened on top of the tabs. `Dialog` moves up too. This uses `react-native-keyboard-controller`, which ships inside Expo Go; the app root is wrapped in its `KeyboardProvider`.
- Text grows with the phone's text size setting, up to 1.5×.
- Crash screen: if a page breaks while drawing, the whole app shows `ErrorState` with "Try again" (the `ErrorBoundary` in `src/app/_layout.tsx`). Taps that break don't reach it; only drawing does.

## Motion and haptics

- Tabs cross-fade. Done pages (booked, published, session complete) fade in over the form they replace. Other pages use the phone's normal slide.
- The `Switch` thumb slides (Reanimated).
- With Reduce Motion on, the tabs and the switch don't animate. The setting is read when the app opens.
- Haptics (`expo-haptics`, ships inside Expo Go): a light tick when a tab, option, star, day or switch changes, and a success buzz when a done page opens. Chips tick only with `ticksOnTap` (pick or remove chips, not links like `CreditPill`). Buttons don't buzz.
