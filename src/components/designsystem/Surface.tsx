import styled, { css } from 'styled-components'
import { defaultSpacing } from '../../styled/mixins/gap'
import { layer, solidLayer } from '../../styled/mixins/theming'

/**
 * Includes spacing and background color
 */
export const Surface = styled.div(
  ({ theme }) => css`
    display: grid;
    ${defaultSpacing}
    ${layer}
    width: 100%;
    border: 1px solid ${theme.colors.layerBgHighlight};
    border-radius: 16px;
  `
)

/**
 * Includes spacing and background color
 */
export const SolidSurface = styled.div(
  ({ theme }) => css`
    ${defaultSpacing}
    ${solidLayer}
    width: 100%;
    border: 1px solid ${theme.colors.layerBgHighlight};
    border-radius: 16px;
  `
)
