import { RefAttributes } from 'react'
import { Link, LinkProps, useLocation } from 'react-router-dom'
import styled, { css, ThemeProps } from 'styled-components'
import { RouteName } from '../../data/types'
import { flexRowWithGap } from '../../styled/mixins/layout'

const MenuBar = styled.nav(
  ({ theme }) => css`
    ${flexRowWithGap({ theme })}
    gap: 4px;
    place-content: center;
    padding: 4px;
    border-radius: 12px;
    background: ${theme.colors.backgroundColor};
    border: 1px solid ${theme.colors.layerBgHighlight};
  `
)

type LocationStyledLinkProps = LinkProps<unknown> &
  RefAttributes<HTMLAnchorElement> &
  ThemeProps<any> & { current: string }

const LocationStyledLink = styled(Link)(
  ({ to, current, theme }: LocationStyledLinkProps) => css`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    height: 34px;
    padding: 0 14px;
    border-radius: 9px;
    font-size: 13px;
    font-weight: 600;
    white-space: nowrap;
    transition: all ${theme.timings.transitionTime} ease;
    color: ${to === current ? theme.colors.backgroundColor : theme.colors.subduedText};
    background: ${to === current ? theme.colors.accentColor : 'transparent'};

    :hover {
      color: ${to === current ? theme.colors.backgroundColor : theme.colors.text};
      background: ${to === current ? theme.colors.accentColorHover : theme.colors.layerBgHighlight};
    }

    @media (max-width: 560px) {
      height: 32px;
      padding: 0 10px;
      font-size: 12px;
    }
  `
)

export default function Menu() {
  const current = useLocation().pathname

  return (
    <MenuBar>
      <LocationStyledLink current={current} to={RouteName.SEARCH}>
        <span>Search</span>
      </LocationStyledLink>

      <LocationStyledLink current={current} to={RouteName.PREFERENCES}>
        <span>Settings</span>
      </LocationStyledLink>

      <LocationStyledLink current={current} to={RouteName.ABOUT}>
        <span>About</span>
      </LocationStyledLink>
    </MenuBar>
  )
}
