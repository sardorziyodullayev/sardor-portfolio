import { createTheme, MantineColorsTuple } from '@mantine/core';

// Custom cyan accent palette
const cyan: MantineColorsTuple = [
  '#e0faff',
  '#b8f2ff',
  '#8aeaff',
  '#5ce2ff',
  '#2ed9ff',
  '#00d0f5',  // primary accent
  '#00b8d9',
  '#009eb8',
  '#008399',
  '#006878',
];

export const theme = createTheme({
  fontFamily: '"DM Sans", "Helvetica Neue", sans-serif',
  fontFamilyMonospace: '"JetBrains Mono", "Fira Code", monospace',
  headings: {
    fontFamily: '"Syne", "DM Sans", sans-serif',
    fontWeight: '700',
  },
  primaryColor: 'cyan',
  colors: { cyan },
  defaultRadius: 'md',
  black: '#0A0A0F',
  white: '#F5F5F7',
  components: {
    Button: {
      defaultProps: {
        radius: 'sm',
      },
    },
  },
});
