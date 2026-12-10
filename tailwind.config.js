// Colors, fonts, text sizes and corners replace Tailwind's defaults, so only these exist.
const color = (name) => `rgb(var(--${name}) / <alpha-value>)`;

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    colors: {
      transparent: 'transparent',
      background: color('background'),
      surface: color('surface'),
      foreground: color('foreground'),
      muted: { DEFAULT: color('muted'), foreground: color('muted-foreground') },
      subtle: color('subtle'),
      border: color('border'),
      primary: { DEFAULT: color('primary'), foreground: color('primary-foreground') },
      you: color('you'),
      credits: color('credits'),
      earned: color('earned'),
      spent: color('spent'),
      card: { 1: color('card-1'), 2: color('card-2'), 3: color('card-3') },
      overlay: 'rgb(var(--overlay) / 0.45)',
      call: color('call'),
      destructive: {
        DEFAULT: color('destructive'),
        foreground: color('destructive-foreground'),
        text: color('destructive-text'),
      },
      success: color('success'),
    },
    // White cards stand out with a thin edge + this light shadow (palette option A).
    // Android draws `elevation` instead of the shadow.
    boxShadow: {
      soft: '0px 2px 8px rgba(24, 23, 28, 0.06)',
      float: '0px 6px 16px rgba(24, 23, 28, 0.25)',
    },
    elevation: { soft: '2', float: '6' },
    // One family per weight: custom fonts on Android ignore fontWeight.
    fontFamily: {
      'sans-regular': ['Inter_400Regular'],
      'sans-medium': ['Inter_500Medium'],
      'sans-semibold': ['Inter_600SemiBold'],
      'sans-bold': ['Inter_700Bold'],
    },
    fontSize: {
      display: ['34px', { lineHeight: '40px' }],
      headline: ['28px', { lineHeight: '34px' }],
      title: ['22px', { lineHeight: '28px' }],
      subhead: ['17px', { lineHeight: '22px' }],
      body: ['15px', { lineHeight: '21px' }],
      'body-small': ['13px', { lineHeight: '18px' }],
      label: ['12px', { lineHeight: '16px' }],
    },
    borderRadius: {
      none: '0px',
      sm: '8px',
      md: '12px',
      lg: '16px',
      full: '9999px',
    },
  },
  plugins: [],
};
