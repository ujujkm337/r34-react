import React, { ChangeEventHandler } from 'react'
import styled, { css } from 'styled-components'
import { defaultBlock } from '../../styled/mixins/layout'
import { defaultInput } from '../../styled/mixins/theming'

const Wrapper = styled.div(
  ({ theme }) => css`
    width: 120px;
    height: ${theme.dimensions.blockHeight};
  `
)

const StyledSelect = styled.select(
  ({ theme }) => css`
    ${defaultInput}
    width: 100%;
    height: 100%;
    border-radius: 10px;
    font-weight: 600;
    padding: 0 10px;
    color: ${theme.colors.text};
    background-color: ${theme.colors.backgroundColor};
    border-color: ${theme.colors.layerBgHighlight};

    :hover {
      border-color: ${theme.colors.accentColor};
    }
  `
)

const Option = styled.option(
  ({ theme }) => css`
    color: ${theme.colors.text};
    background-color: ${theme.colors.backgroundColor2};
    ${defaultBlock({ theme })}
  `
)

interface SelectProps {
  options: Record<string, string>
  value: string
  onChange: ChangeEventHandler
}

export default function Select(props: SelectProps) {
  const { options, value, onChange } = props

  return (
    <Wrapper>
      <StyledSelect value={value} onChange={onChange}>
        {Object.entries(options).map(([optionKey, optionValue]) => (
          <Option key={optionKey} value={optionKey}>
            {optionValue}
          </Option>
        ))}
      </StyledSelect>
    </Wrapper>
  )
}
