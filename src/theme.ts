import { themes } from 'r34-branding'

const dimensions = {
  borderRadius: '12px',
  borderWidth: '1px',
  spacing: '6px',
  bigSpacing: '12px',
  hugeSpacing: '24px',
  blockHeight: '44px',
  bodyWidth: '960px',
  modalWidth: '520px',
}

const timings = {
  transitionTime: '0.18s',
  longTransitionTime: '0.22s',
}

const fontSizes = {
  content: '15px',
  bigTitle: '32px',
}

const darkPalette = {
  text: '#f3f0e8',
  subduedText: '#9aa1ad',
  backgroundColor: '#0c0e11',
  backgroundColor2: '#1b2028',
  layerBg: '#151a20',
  layerBgSolid: '#11151a',
  layerBgHighlight: '#28303b',
  accentColor: '#ff5a36',
  accentColorHover: '#ff7354',
  accentColorActive: '#e84826',
  toggleOff: '#3a4350',
  focus: '#ff5a36',
  liked: '#ff5a36',
  positive: '#4ade80',
  negative: '#f87171',
  backdrop: '#050608dd',
}

const lightPalette = {
  text: '#191c21',
  subduedText: '#697180',
  backgroundColor: '#f4f1ea',
  backgroundColor2: '#e9e4d9',
  layerBg: '#ffffff',
  layerBgSolid: '#ffffff',
  layerBgHighlight: '#e2dccf',
  accentColor: '#dc4a24',
  accentColorHover: '#c93f1c',
  accentColorActive: '#b23517',
  toggleOff: '#b8b2a6',
  focus: '#dc4a24',
  liked: '#dc4a24',
  positive: '#1f9d55',
  negative: '#d64545',
  backdrop: '#191c21aa',
}

const makeTheme = (palette: typeof darkPalette, shadow = { radius: '24px', color: '#00000055' }) => ({
  ...themes.dark,
  colors: {
    ...themes.dark.colors,
    ...palette,
  },
  dimensions,
  timings,
  fontSizes,
  shadow,
})

export const brandThemes: Record<string, any> = {
  dark: makeTheme(darkPalette),
  light: makeTheme(lightPalette, { radius: '20px', color: '#3b2f1e1f' }),
  coffee: makeTheme({
    ...darkPalette,
    backgroundColor: '#12100d',
    backgroundColor2: '#211d18',
    layerBg: '#1a1712',
    layerBgSolid: '#15130f',
    layerBgHighlight: '#302a22',
  }),
  deepsea: makeTheme({
    ...darkPalette,
    backgroundColor: '#0b1016',
    backgroundColor2: '#18212b',
    layerBg: '#111923',
    layerBgSolid: '#0e151d',
    layerBgHighlight: '#233040',
  }),
}
