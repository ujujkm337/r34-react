import React from 'react'
import { useTheme } from 'styled-components'

export default function BrandMark(props: { size?: number; className?: string }) {
  const theme = useTheme()
  const size = props.size ?? 36

  return (
    <svg
      xmlns='http://www.w3.org/2000/svg'
      width={size}
      height={size}
      viewBox='0 0 40 40'
      className={props.className}
      aria-hidden='true'
    >
      <rect width='40' height='40' rx='11' fill={theme.colors.accentColor} />
      <path
        d='M11 13h9.5c3.6 0 5.8 1.9 5.8 5 0 2.1-1.1 3.7-3 4.5l3.5 5.5h-4.3l-2.9-4.8H15V28h-4V13Zm4 3.4v3.5h5c1.4 0 2.2-.6 2.2-1.8 0-1.1-.8-1.7-2.2-1.7h-5Z'
        fill={theme.colors.backgroundColor}
      />
    </svg>
  )
}
