import React from 'react'
import { Link } from 'react-router-dom'
import styled, { css, useTheme } from 'styled-components'
import { RouteName } from '../../data/types'
import { usePageTitle } from '../../hooks/usePageTitle'
import { GithubIcon, PrivacyIcon, TermsIcon } from '../../icons/FontAwesomeIcons'
import BrandMark from '../../icons/BrandMark'
import { buttonBaseStyle, multilineList } from '../../styled/mixins/layout'
import { LinkButton } from '../designsystem/Buttons'
import { DefaultPageColumn } from '../designsystem/DefaultPageColumn'
import { FlexColumn } from '../designsystem/FlexColumn'
import { HorizontalLine } from '../designsystem/Lines'
import { Faded, Title } from '../designsystem/Text'
import TitledSurface from '../designsystem/TitledSurface'
import Header from '../features/Header'

const AboutSurface = styled(TitledSurface)`
  grid-template-rows: auto auto auto auto 1fr;
  grid-template-columns: auto auto 1fr;
  padding: ${({ theme }) => theme.dimensions.hugeSpacing};
`

const AppLogo = styled(BrandMark)`
  height: 84px;
  width: 84px;
  grid-area: 1/1/4/2;
`

const Name = styled(Title)`
  text-align: left;
  grid-area: 1/2/2/4;
  font-weight: 800;
  letter-spacing: -0.02em;
`

const ShortDesc = styled(Faded)`
  grid-area: 2/2/3/4;
`

const FlexRow = styled.div`
  grid-area: 3/2/4/4;
  display: flex;
  gap: 10px;
  overflow-x: auto;
  padding-bottom: 4px;
`

const Divider = styled(HorizontalLine)`
  grid-area: 4/1/5/4;
`

const Body = styled.div`
  grid-area: 5/1/6/4;
  display: flex;
  flex-direction: column;
  gap: 10px;
  color: ${({ theme }) => theme.colors.subduedText};
  line-height: 1.6;
`

const AdditionalLinks = styled.div`
  ${multilineList}
  place-content: center;
`

const FadedLink = styled(Link)(
  ({ theme }) => css`
    ${buttonBaseStyle}
    color: ${theme.colors.subduedText};

    :visited {
      color: ${theme.colors.subduedText};
    }

    :hover {
      color: ${theme.colors.text};
    }
  `
)

export default function About() {
  usePageTitle('Rule34 — About')

  const iconColor = useTheme().colors.text

  return (
    <FlexColumn>
      <Header />
      <DefaultPageColumn>
        <AboutSurface title='The app' compact>
          <AppLogo size={84} />
          <Name>Rule34</Name>
          <ShortDesc>Hosted at rule34.703070.xyz</ShortDesc>
          <FlexRow>
            <LinkButton href='https://github.com/ujujkm337/r34-react' target='_blank' rel='noopener noreferrer'>
              <GithubIcon color={iconColor} />
              Source
            </LinkButton>
          </FlexRow>
          <Divider />
          <Body>
            <p>
              A clean, fast browser for rule34.xxx. Search by tag, filter by rating and sort results the way you want.
            </p>
            <p>
              This is a self-hosted fork of the open-source Rule34 React project, running as a static site on GitHub
              Pages with content loaded from the public rule34 API.
            </p>
          </Body>
        </AboutSurface>
        <AboutSurface title='Disclaimer' compact>
          <Body style={{ gridArea: '1/1/2/4' }}>
            <p>
              This site is not affiliated with rule34.xxx or with the original Rule34 React authors. All content is
              provided by third-party services and is intended for adults only.
            </p>
            <p>You must be at least 18 years old to use this site.</p>
          </Body>
        </AboutSurface>
        <AdditionalLinks>
          <FadedLink to={RouteName.TERMS}>
            <TermsIcon /> Terms and Conditions
          </FadedLink>
          <FadedLink to={RouteName.PRIVACY}>
            <PrivacyIcon /> Privacy
          </FadedLink>
        </AdditionalLinks>
      </DefaultPageColumn>
    </FlexColumn>
  )
}
