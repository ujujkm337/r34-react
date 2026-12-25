import React from 'react'
import styled, { css, DefaultTheme } from 'styled-components'
import { gap } from '../../styled/mixins/gap'
import { Surface } from './Surface'
import { Title } from './Text'

const PaddedTitle = styled(Title)(
  ({ theme }) => css`
    padding: ${theme.dimensions.hugeSpacing} 4px 8px;
    font-size: 12px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.14em;
    text-align: left;
    color: ${theme.colors.subduedText};
  `
)

const PaddedSurface = styled(Surface)(
  ({ theme, $compact }: { theme: DefaultTheme; $compact: boolean }) => css`
    padding: ${$compact ? theme.dimensions.hugeSpacing : theme.dimensions.hugeSpacing};
    ${gap($compact ? theme.dimensions.bigSpacing : theme.dimensions.bigSpacing)};
  `
)

interface TitledSurfaceProps {
  title: React.ReactNode
  children: React.ReactNode
  compact?: boolean
  className?: string
}

export default function TitledSurface(props: TitledSurfaceProps) {
  const { title, children, className, compact = false } = props

  return (
    <>
      <PaddedTitle>{title}</PaddedTitle>
      <PaddedSurface $compact={compact} className={className}>
        {children}
      </PaddedSurface>
    </>
  )
}
