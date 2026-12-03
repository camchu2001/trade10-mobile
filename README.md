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

## Layout

- `src/app/`: screens. Each file is a route (Expo Router).
- `src/`: everything else (components, theme, mock data, stores), added as the app grows.
- `assets/`: icon, splash, images and fonts.

Only use libraries that ship inside Expo Go. A custom native module would stop the app from opening in Expo Go.
