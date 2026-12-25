import styled, { css } from 'styled-components'
import { buttonBaseStyle } from '../../styled/mixins/layout'
import { dropShadow } from '../../styled/mixins/shadow'
import { primary, transitionAll } from '../../styled/mixins/theming'

const TextButton = styled.button`
  ${buttonBaseStyle}
`

export const LinkButton = styled.a(
  ({ theme }) => css`
    ${buttonBaseStyle}

    gap: 8px;
    padding: 0 18px;
    background-color: ${theme.colors.layerBg};
    border: 1px solid ${theme.colors.layerBgHighlight};
    border-radius: 10px;
    color: ${theme.colors.text};
    font-weight: 600;

    :visited {
      color: ${theme.colors.text} !important;
      text-decoration: none !important;
    }

    :hover {
      opacity: 0.8;
      text-decoration: none !important;
    }

    :active {
      opacity: 0.6;
      text-decoration: none !important;
    }
  `
)

export const InvisButton = styled.button(
  ({ theme }) => css`
    background-color: transparent;
    border: none;
    padding: ${theme.dimensions.bigSpacing};
    color: ${theme.colors.text};
    cursor: pointer;
    font-size: ${theme.fontSizes.content};

    ${dropShadow}

    svg {
      ${transitionAll}
    }
  `
)

export const PrimaryButton = styled(TextButton)(
  ({ theme }) => css`
    ${primary}
    font-weight: 700;
    gap: 8px;
    padding: 0 20px;
    border-radius: 10px;

    :hover {
      filter: none;
      background-color: ${theme.colors.accentColorHover};
    }
  `
)

export const BlockButton = styled(PrimaryButton)`
  width: 100%;
`

export const AddButton = styled(PrimaryButton)(
  ({ theme }) => css`
    border-radius: ${theme.dimensions.borderRadius};
    min-width: ${theme.dimensions.blockHeight};
    padding: 0;
    flex-shrink: 0;
  `
)

export const ModifierButton = styled(TextButton)(
  ({ theme }) => css`
    background-color: transparent;
    min-width: ${theme.dimensions.blockHeight};
    padding: 0;
    font-size: 22px;
    font-weight: 600;
    color: ${theme.colors.accentColor};
    border: 1px solid ${theme.colors.layerBgHighlight};
    border-radius: ${theme.dimensions.borderRadius};
    flex-shrink: 0;

    :hover {
      border-color: ${theme.colors.accentColor};
      background: ${theme.colors.accentColor}12;
    }
  `
)
