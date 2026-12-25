import React, { ChangeEventHandler, KeyboardEventHandler, useCallback } from 'react'
import styled, { css } from 'styled-components'

const Input = styled.input(
  (props) => css`
    flex: 1;
    min-width: 0;
    height: ${props.theme.dimensions.blockHeight};
    padding: 0 16px;
    border: 1px solid ${props.theme.colors.layerBgHighlight};
    border-radius: ${props.theme.dimensions.borderRadius};
    outline: none;
    background: ${props.theme.colors.backgroundColor};
    color: ${props.theme.colors.text};
    font-size: ${props.theme.fontSizes.content};
    transition: border-color ${props.theme.timings.transitionTime} ease, box-shadow ${props.theme.timings.transitionTime} ease;

    ::placeholder {
      color: ${props.theme.colors.subduedText};
    }

    :focus {
      border-color: ${props.theme.colors.accentColor};
      box-shadow: 0 0 0 3px ${props.theme.colors.accentColor}22;
    }
  `
)

interface TagInputProps {
  value: string
  setValue: (newValue: string) => void
  onSubmit: () => void
}

export default function TagInput(props: TagInputProps) {
  const { value, setValue, onSubmit } = props

  const handleChange: ChangeEventHandler<HTMLInputElement> = useCallback(
    (event) => {
      setValue(event.target.value)
    },
    [setValue]
  )

  const handleEnter: KeyboardEventHandler = useCallback(
    (event: React.KeyboardEvent) => {
      if (event.key === 'Enter') {
        onSubmit()
      }
    },
    [onSubmit]
  )

  return (
    <Input
      id='tag-input'
      value={value}
      onChange={handleChange}
      onKeyDown={handleEnter}
      placeholder='Search for tags'
      aria-label='Search'
    />
  )
}
