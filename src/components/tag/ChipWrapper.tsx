import styled, { css, DefaultTheme } from 'styled-components'
import { TagIsActive } from '../../data/types'
import { flexRowWithGap } from '../../styled/mixins/layout'
import { primary, secondary, focus } from '../../styled/mixins/theming'

const dropdownBorderRadius = (collapsed: boolean, theme: DefaultTheme) =>
  collapsed ? theme.dimensions.borderRadius : `${theme.dimensions.borderRadius} ${theme.dimensions.borderRadius} 0 0`

const switchingColors = (active: TagIsActive, collapsed: boolean, theme: DefaultTheme) => {
  switch (active) {
    case 'direct':
      return css`
        ${primary}
      `
    case 'indirect':
      return css`
        color: ${theme.colors.accentColor};
        background-color: ${theme.colors.accentColor}40;

        :hover {
          background-color: ${theme.colors.accentColor}60;
        }

        :active {
          background-color: ${theme.colors.accentColor}50;
        }

        ${focus}
      `
    case 'no':
      return css`
        ${secondary}
      `
  }
}

export const ChipWrapper = styled.div(
  (props: { active: TagIsActive; collapsed: boolean; theme: DefaultTheme }) =>
    css`
      cursor: pointer;
      ${flexRowWithGap({ theme: props.theme })}
      ${switchingColors(props.active, props.collapsed, props.theme)}
      padding: 0 14px;
      height: 36px;
      border-radius: ${props.active === 'no' ? '10px' : dropdownBorderRadius(props.collapsed, props.theme)};
      font-size: 13px;
      font-weight: 600;
      user-select: none;
      transition: background-color ${props.theme.timings.transitionTime} ease, border-color ${props.theme.timings.transitionTime} ease;

      ${props.active === 'no'
        ? css`
            border-color: ${props.theme.colors.layerBgHighlight};
            color: ${props.theme.colors.text};

            :hover {
              border-color: ${props.theme.colors.accentColor};
              color: ${props.theme.colors.accentColor};
            }
          `
        : ''}

      ${props.collapsed
        ? ''
        : css`
            border-bottom-color: ${props.theme.colors.accentColor};
          `}
    `
)
