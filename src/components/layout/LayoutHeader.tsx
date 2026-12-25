import React, { useEffect } from 'react'
import { useSelector } from 'react-redux'
import { selectCount } from '../../redux/selectors'
import SearchEditor from '../features/SearchEditor'
import Header from '../features/Header'
import LayoutElementProps from './LayoutElementProps'
import { NO_OP } from '../../data/types'
import SearchPlaceholder from '../widgets/SearchPlaceholder'
import ResultsTitle from '../widgets/ResultsTitle'
import { centeredMaxWidth, flexColumn } from '../../styled/mixins/layout'
import styled, { css } from 'styled-components'

const HeroContainer = styled.div`
  ${flexColumn}
  gap: 10px;
  ${centeredMaxWidth}
  padding: 48px 20px 8px;
`

const HeroTitle = styled.h1(
  ({ theme }) => css`
    font-size: clamp(28px, 5vw, 44px);
    font-weight: 800;
    line-height: 1.08;
    letter-spacing: -0.035em;
    color: ${theme.colors.text};
    margin: 0;
  `
)

const HeroAccent = styled.span(
  ({ theme }) => css`
    color: ${theme.colors.accentColor};
    font-size: inherit;
    font-weight: inherit;
    font-family: inherit;
  `
)

const HeroSub = styled.p(
  ({ theme }) => css`
    max-width: 560px;
    color: ${theme.colors.subduedText};
    font-size: 16px;
    line-height: 1.55;
    margin: 0;
  `
)

const HeroEyebrow = styled.span(
  ({ theme }) => css`
    font-family: 'JetBrains Mono', monospace;
    font-size: 11px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.16em;
    color: ${theme.colors.accentColor};
    margin-bottom: 4px;
  `
)

export default function LayoutHeader({ onLoad = NO_OP, virtualRef, style }: LayoutElementProps) {
  const count = useSelector(selectCount)

  // Trigger load event when count is > 0
  // This is used to re-measure the element
  useEffect(() => {
    count > 0 && onLoad()
  }, [count, onLoad])

  return (
    <div onLoad={onLoad} ref={virtualRef} style={style} role='row'>
      <Header />

      <HeroContainer>
        <HeroEyebrow>РУЛ34 · RULE34.703070.XYZ</HeroEyebrow>
        <HeroTitle>
          Rule34, without <HeroAccent>the clutter.</HeroAccent>
        </HeroTitle>
        <HeroSub>
          A fast, distraction-free way to search millions of posts by tag. Clean layout, keyboard friendly, built for
          any screen.
        </HeroSub>
      </HeroContainer>

      <SearchEditor onLoad={onLoad} />
      {count > 0 ? <ResultsTitle /> : <SearchPlaceholder />}
    </div>
  )
}
