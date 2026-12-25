import styled, { css } from 'styled-components'
import BrandMark from '../../icons/BrandMark'
import { flexColumn } from '../../styled/mixins/layout'
import OfflineIndicator from '../widgets/OfflineIndicator'
import Menubar from '../widgets/Menubar'
import React from 'react'

const HeaderWrapper = styled.header(
  ({ theme }) => css`
    position: sticky;
    top: 0;
    z-index: 50;
    ${flexColumn}
    background: ${theme.colors.layerBgSolid}e6;
    backdrop-filter: blur(14px);
    border-bottom: 1px solid ${theme.colors.layerBgHighlight};
  `
)

const Inner = styled.div`
  width: 100%;
  max-width: 960px;
  margin: 0 auto;
  padding: 10px 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;

  @media (max-width: 560px) {
    padding: 8px 12px;
    gap: 8px;
  }
`

const Brand = styled.a(
  ({ theme }) => css`
    display: inline-flex;
    align-items: center;
    gap: 10px;
    color: ${theme.colors.text};
    flex-shrink: 0;

    :hover {
      color: ${theme.colors.text};
    }
  `
)

const BrandText = styled.div`
  display: flex;
  flex-direction: column;
  line-height: 1.1;

  @media (max-width: 560px) {
    display: none;
  }
`

const BrandName = styled.span(
  ({ theme }) => css`
    font-size: 16px;
    font-weight: 800;
    letter-spacing: -0.02em;
    color: ${theme.colors.text};
  `
)

const BrandDomain = styled.span(
  ({ theme }) => css`
    font-family: 'JetBrains Mono', monospace;
    font-size: 10px;
    letter-spacing: 0.04em;
    color: ${theme.colors.subduedText};
    margin-top: 3px;
  `
)

const Right = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;

  @media (max-width: 560px) {
    gap: 8px;
  }
`

export default function Header() {
  return (
    <HeaderWrapper role='cell'>
      <Inner>
        <Brand href='#/' aria-label='Rule34 home'>
          <BrandMark size={36} />
          <BrandText>
            <BrandName>Rule34</BrandName>
            <BrandDomain>703070.xyz</BrandDomain>
          </BrandText>
        </Brand>
        <Right>
          <Menubar />
          <OfflineIndicator />
        </Right>
      </Inner>
    </HeaderWrapper>
  )
}
