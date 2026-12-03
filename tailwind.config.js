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
      foreground: color('foreground'),
      muted: { DEFAULT: color('muted'), foreground: color('muted-foreground') },
      subtle: color('subtle'),
      border: color('border'),
      primary: { DEFAULT: color('primary'), foreground: color('primary-foreground') },
      card: color('card'),
      overlay: 'rgb(var(--overlay) / 0.45)',
      call: color('call'),
      destructive: color('destructive'),
      accent: color('accent'),
    },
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
