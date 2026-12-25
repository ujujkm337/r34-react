import React, { MouseEventHandler } from 'react'
import styled, { css, DefaultTheme } from 'styled-components'
import { supportsAspectRatio } from '../../data/browserUtils'

const Track = styled.div(
  (props: { value: boolean; theme: DefaultTheme }) => css`
    height: 24px;
    width: 44px;
    border: none;
    border-radius: 30px;
    background-color: ${props.value ? props.theme.colors.accentColor : props.theme.colors.layerBgHighlight};
    transition: background-color ${props.theme.timings.longTransitionTime} ease-in-out;
    cursor: pointer;
    flex-shrink: 0;
  `
)

/**
 * CSS helper that falls back to less fancy styling on older browsers
 */
function circle() {
  return supportsAspectRatio
    ? css`
        height: 100%;
        aspect-ratio: 1/1;
      `
    : css`
        height: 100%;
        width: 22px;
      `
}

const Thumb = styled.div(
  (props: { value: boolean; theme: DefaultTheme }) => css`
    ${circle()}
    background-color: ${props.value ? props.theme.colors.backgroundColor : props.theme.colors.text};
    border-radius: 100px;
    margin: 2px;
    height: 20px;
    transition: all 0.2s ease-in-out;
    transform: translate(${props.value ? '20px' : '0px'});
  `
)

interface ToggleProps {
  value: boolean
  onToggle: MouseEventHandler
}

export default function Toggle(props: ToggleProps) {
  const { value, onToggle } = props

  return (
    <Track value={value} onClick={onToggle} role='checkbox' aria-checked={value}>
      <Thumb value={value} />
    </Track>
  )
}
