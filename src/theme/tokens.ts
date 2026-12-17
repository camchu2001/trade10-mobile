// Design-system numbers for props that can't take a class, like an icon's size.

export const iconSize = { sm: 16, md: 20, lg: 24, xl: 40 } as const;

// Smallest tap area (44×44). Smaller controls reach it with hitSlop.
export const minTapSize = 44;

// Largest text size, as a multiple of normal, when the phone's text size setting is turned up.
export const maxTextScale = 1.5;

// Space kept between the keyboard and the focused text box; also a pinned footer's least bottom room.
export const keyboardGap = 12;

// How long moves take, in milliseconds: small ones (the switch sliding) and cards (featured deck).
export const motionDuration = { fast: 150, medium: 250 } as const;
