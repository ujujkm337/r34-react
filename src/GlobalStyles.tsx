import { createGlobalStyle, css } from 'styled-components'

export default createGlobalStyle(
  ({ theme }) => css`
    p,
    a,
    button,
    span,
    div,
    select,
    input,
    label,
    h1,
    h2,
    h3 {
      font-family: 'Manrope', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
      font-size: ${theme.fontSizes.content};
    }

    html {
      background-color: ${theme.colors.backgroundColor};
    }

    body {
      font-size: ${theme.fontSizes.content};
      color: ${theme.colors.text};
      background-color: ${theme.colors.backgroundColor};
      background-image: radial-gradient(
        900px 460px at 50% -120px,
        ${theme.colors.accentColor}14,
        transparent 70%
      );
      background-attachment: fixed;
      transition: color 0.3s, background-color 0.3s;
      line-height: 1.5;

      // always show scrollbar to prevent layout shifts when changing pages
      overflow-y: scroll;
    }

    a {
      color: ${theme.colors.accentColor};
      text-decoration: none;
      transition: color 0.18s ease;

      :hover {
        color: ${theme.colors.accentColorHover};
      }
    }

    ::selection {
      background: ${theme.colors.accentColor};
      color: ${theme.colors.backgroundColor};
    }

    // Not a touch device
    // Touch devices have nice scrollbars by default
    @media (pointer: fine) {
      button,
      input,
      select {
        &:focus-visible {
          outline: 2px solid ${theme.colors.accentColor};
          outline-offset: 2px;
        }
      }

      ::-webkit-scrollbar {
        height: 10px;
        width: 10px;
        transition: all ${theme.timings.transitionTime} ease-in-out;
      }

      ::-webkit-scrollbar-track {
        background: transparent;
      }

      ::-webkit-scrollbar-thumb {
        background: ${theme.colors.layerBgHighlight};
        border: 3px solid transparent;
        background-clip: padding-box;
        border-radius: 1000px;

        :hover {
          background: ${theme.colors.subduedText};
          background-clip: padding-box;
        }
      }
    }
  `
)
