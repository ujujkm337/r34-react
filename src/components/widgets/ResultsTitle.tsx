import React from 'react'
import styled, { css } from 'styled-components'
import { useSelector } from 'react-redux'
import useToggle from '../../hooks/useToggle'
import { formatCount } from '../../misc/formatting'
import { selectCount } from '../../redux/selectors'
import { Title } from '../designsystem/Text'

const ClickableTitle = styled(Title)(
  ({ theme }) => css`
    cursor: pointer;
    max-width: ${theme.dimensions.bodyWidth};
    margin: 28px auto 0;
    padding: 0 ${theme.dimensions.hugeSpacing} 12px;
    text-align: left;
    font-size: 13px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.12em;
    color: ${theme.colors.subduedText};
    user-select: none;

    :hover {
      color: ${theme.colors.text};
    }
  `
)

export default function ResultsTitle() {
  const [fullNumber, toggleFullNumber] = useToggle()
  const count = useSelector(selectCount)

  const formattedCount = fullNumber ? count.toLocaleString() : formatCount(count)

  return (
    <ClickableTitle id='results' onClick={toggleFullNumber}>
      {formattedCount} results
    </ClickableTitle>
  )
}
